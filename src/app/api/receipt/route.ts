import { NextResponse } from 'next/server';
import { triggerGoogleSheetWebhook } from '@/lib/guest-store';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, itemGifted, amountPaid, note, fileName } = body;

    if (!fullName || !phone || !amountPaid) {
      return NextResponse.json(
        { error: 'Please provide your name, phone number, and amount paid.' },
        { status: 400 }
      );
    }

    await triggerGoogleSheetWebhook({
      action: 'receipt',
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: String(email || '').trim(),
      itemGifted: String(itemGifted || 'Cash Gift').trim(),
      amountPaid: String(amountPaid).trim(),
      note: String(note || '').trim(),
      fileName: String(fileName || 'Sent via WhatsApp').trim(),
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your gift confirmation has been recorded.',
    });
  } catch (err: any) {
    console.error('Receipt submission error:', err);
    return NextResponse.json(
      { error: 'Could not submit receipt confirmation. Please try again.' },
      { status: 500 }
    );
  }
}
