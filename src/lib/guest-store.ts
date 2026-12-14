import crypto from 'crypto';

export interface PlusOne {
  name: string;
}

export interface GuestRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  guest_type: 'general' | 'vip';
  seat_number: string;
  seat_count: number;
  events_attending: string[];
  plus_ones: PlusOne[];
  dietary_note: string;
  vip_code_used: string | null;
  checked_in: boolean;
  checked_in_at?: string | null;
  registered_at: string;
}

export const MAX_RECEPTION_SEATS = Number(
  process.env.RECEPTION_SEAT_CAPACITY || 300
);

const DEFAULT_VIP_CODES: Record<string, { label: string; maxUses: number }> = {
  EDEN27VIP: { label: 'VIP Guest of Honour', maxUses: 60 },
  FAMILY27: { label: 'Parents & Immediate Family', maxUses: 40 },
  BRIDE27: { label: "Bride's Special VIP", maxUses: 30 },
  GROOM27: { label: "Groom's Special VIP", maxUses: 30 },
};

// In-memory fallback only when GOOGLE_SHEET_WEBHOOK_URL is not configured
const memoryGuests: GuestRecord[] = [];
let memoryNextSeat = 1;

function getWebhookUrl(): string | null {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url || url.includes('placeholder')) return null;
  return url;
}

export function verifyLocalVipCode(rawCode: string): {
  valid: boolean;
  label?: string;
  error?: string;
} {
  const code = (rawCode || '').trim().toUpperCase();
  const config = DEFAULT_VIP_CODES[code];
  if (!config) {
    return { valid: false, error: 'Invalid VIP access code.' };
  }
  return { valid: true, label: config.label };
}

export async function registerGuestInStore(input: {
  fullName: string;
  phone: string;
  email?: string;
  guestType?: 'general' | 'vip';
  eventsAttending?: string[];
  plusOnes?: PlusOne[];
  dietaryNote?: string;
  vipCode?: string | null;
}): Promise<{
  guest: GuestRecord;
  alreadyRegistered: boolean;
  totalSeatsAllocated: number;
  maxSeats: number;
}> {
  const validPlusOnes = (input.plusOnes || []).filter(
    (p) => p && typeof p.name === 'string' && p.name.trim().length > 0
  );
  const partySize = 1 + validPlusOnes.length;
  const guestType = input.guestType === 'vip' ? 'vip' : 'general';

  if (guestType === 'vip' && input.vipCode) {
    const check = verifyLocalVipCode(input.vipCode);
    if (!check.valid) {
      throw new Error(check.error || 'Invalid VIP code');
    }
  }

  const webhookUrl = getWebhookUrl();
  const guestId = crypto.randomUUID();
  const registeredAt = new Date().toISOString();

  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'register',
        id: guestId,
        seatCount: partySize,
        fullName: input.fullName.trim(),
        phone: input.phone.trim(),
        email: (input.email || '').trim(),
        guestType: guestType.toUpperCase(),
        eventsAttending: (input.eventsAttending || []).join(', '),
        plusOnesCount: validPlusOnes.length,
        plusOnesNames: validPlusOnes.map((p) => p.name).join(', '),
        dietaryNote: (input.dietaryNote || '').trim(),
        vipCodeUsed: input.vipCode ? input.vipCode.trim().toUpperCase() : '',
        registeredAt,
      }),
    });

    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Could not allocate reception seat.');
    }

    return {
      guest: data.guest,
      alreadyRegistered: Boolean(data.alreadyRegistered),
      totalSeatsAllocated: Number(data.totalSeatsAllocated || partySize),
      maxSeats: Number(data.maxSeats || MAX_RECEPTION_SEATS),
    };
  }

  // Fallback for local dev without GOOGLE_SHEET_WEBHOOK_URL
  const prefix = guestType === 'vip' ? 'VIP' : 'R';
  const startSeat = memoryNextSeat;
  const endSeat = startSeat + partySize - 1;
  const pad = (n: number) => String(n).padStart(3, '0');
  const seatNumber =
    partySize === 1
      ? `${prefix}-${pad(startSeat)}`
      : `${prefix}-${pad(startSeat)} to ${prefix}-${pad(endSeat)}`;

  const newGuest: GuestRecord = {
    id: guestId,
    full_name: input.fullName.trim(),
    phone: input.phone.trim(),
    email: (input.email || '').trim(),
    guest_type: guestType,
    seat_number: seatNumber,
    seat_count: partySize,
    events_attending: input.eventsAttending || [],
    plus_ones: validPlusOnes,
    dietary_note: (input.dietaryNote || '').trim(),
    vip_code_used: input.vipCode ? input.vipCode.trim().toUpperCase() : null,
    checked_in: false,
    checked_in_at: null,
    registered_at: registeredAt,
  };

  memoryNextSeat = endSeat + 1;
  memoryGuests.unshift(newGuest);

  return {
    guest: newGuest,
    alreadyRegistered: false,
    totalSeatsAllocated: memoryGuests.reduce((s, g) => s + g.seat_count, 0),
    maxSeats: MAX_RECEPTION_SEATS,
  };
}

export async function listGuestsFromStore(): Promise<{
  guests: GuestRecord[];
  totalSeatsAllocated: number;
  maxSeats: number;
}> {
  const webhookUrl = getWebhookUrl();
  if (webhookUrl) {
    const res = await fetch(`${webhookUrl}?action=list`, {
      cache: 'no-store',
    });
    const data = await res.json();
    return {
      guests: Array.isArray(data.guests) ? data.guests : [],
      totalSeatsAllocated: Number(data.totalSeatsAllocated || 0),
      maxSeats: Number(data.maxSeats || MAX_RECEPTION_SEATS),
    };
  }

  return {
    guests: memoryGuests,
    totalSeatsAllocated: memoryGuests.reduce((s, g) => s + g.seat_count, 0),
    maxSeats: MAX_RECEPTION_SEATS,
  };
}

export async function searchGuestInStore(
  rawQuery: string
): Promise<GuestRecord | null> {
  const q = (rawQuery || '').trim();
  if (!q) return null;

  const webhookUrl = getWebhookUrl();
  if (webhookUrl) {
    const res = await fetch(
      `${webhookUrl}?action=search&q=${encodeURIComponent(q)}`,
      { cache: 'no-store' }
    );
    const data = await res.json();
    return data.guest || null;
  }

  const lower = q.toLowerCase();
  return (
    memoryGuests.find(
      (g) =>
        g.id.toLowerCase() === lower ||
        g.seat_number.toLowerCase().includes(lower) ||
        g.full_name.toLowerCase().includes(lower)
    ) || null
  );
}

export async function checkInGuestInStore(
  guestId: string
): Promise<GuestRecord | null> {
  const webhookUrl = getWebhookUrl();
  if (webhookUrl) {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'checkin',
        id: guestId,
      }),
    });
    const data = await res.json();
    return data.guest || null;
  }

  const idx = memoryGuests.findIndex((g) => g.id === guestId);
  if (idx === -1) return null;
  memoryGuests[idx].checked_in = true;
  memoryGuests[idx].checked_in_at = new Date().toISOString();
  return memoryGuests[idx];
}

export async function triggerGoogleSheetWebhook(
  payload: Record<string, any>
): Promise<boolean> {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) return false;
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (err) {
    console.error('Google Sheet Webhook error:', err);
    return false;
  }
}
