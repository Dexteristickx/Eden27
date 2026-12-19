/**
 * ============================================================================
 * EDEN27 WEDDING — LUXURY GOOGLE SHEETS DATABASE & AUTO-EMAIL SENDER
 * ============================================================================
 * Supports Vercel Serverless + Cloudflare DNS (no VPS required):
 * - doGet:  Lists all guests (for /admin) or searches a guest (for /admin/checkin)
 * - doPost: Atomic 300-seat Reception Allocation, Door Check-In, & Gmail E-Ticket
 *
 * HOW TO UPDATE:
 * 1. In your Google Sheet, click Extensions -> Apps Script.
 * 2. Replace the code with this file and click Save (Ctrl+S).
 * 3. Click "Deploy" -> "Manage deployments" -> Pencil Icon (Edit) ->
 *    Version: "New version" -> Who has access: "Anyone" -> Click "Deploy".
 * ============================================================================
 */

var MAX_RECEPTION_SEATS = 300;

function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || "list";
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() < 3 || sheet.getRange("A3").getValue() !== "Seat Number") {
      return jsonResponse({
        success: true,
        guests: [],
        totalSeatsAllocated: 0,
        maxSeats: MAX_RECEPTION_SEATS
      });
    }

    var guests = readAllGuestsFromSheet(sheet);
    var totalSeatsAllocated = 0;
    for (var i = 0; i < guests.length; i++) {
      totalSeatsAllocated += Number(guests[i].seat_count || 1);
    }

    if (action === "search") {
      var q = String((e.parameter && e.parameter.q) || "").trim().toLowerCase();
      var found = null;
      for (var j = 0; j < guests.length; j++) {
        var g = guests[j];
        if (
          g.id.toLowerCase() === q ||
          g.seat_number.toLowerCase() === q ||
          g.seat_number.toLowerCase().indexOf(q) !== -1 ||
          g.full_name.toLowerCase().indexOf(q) !== -1 ||
          g.phone.replace(/\s+/g, "").indexOf(q.replace(/\s+/g, "")) !== -1
        ) {
          found = g;
          break;
        }
      }
      return jsonResponse({ success: Boolean(found), guest: found });
    }

    return jsonResponse({
      success: true,
      guests: guests,
      totalSeatsAllocated: totalSeatsAllocated,
      maxSeats: MAX_RECEPTION_SEATS
    });
  } catch (err) {
    return jsonResponse({ success: false, error: err.toString() });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);

  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (data.action === "format_reset") {
      sheet.clear();
      setupLuxurySheetTemplate(sheet);
      return jsonResponse({ success: true, action: "format_reset" });
    }

    // Handle Registry Gift Payment Receipt Confirmation (saved in separate "Gift Receipts" tab)
    if (data.action === "receipt") {
      var ss = SpreadsheetApp.getActiveSpreadsheet();
      var receiptSheet = ss.getSheetByName("Gift Receipts");
      if (!receiptSheet) {
        receiptSheet = ss.insertSheet("Gift Receipts");
        setupReceiptSheetTemplate(receiptSheet);
      }

      var rcptRow = Math.max(receiptSheet.getLastRow() + 1, 3);
      receiptSheet.getRange(rcptRow, 3).setNumberFormat("@"); // Phone as plain text

      var rcptDate = Utilities.formatDate(
        data.submittedAt ? new Date(data.submittedAt) : new Date(),
        "Africa/Lagos",
        "MMM d, yyyy · h:mm a"
      );

      receiptSheet.getRange(rcptRow, 1, 1, 8).setValues([[
        rcptDate,
        data.fullName || "",
        String(data.phone || "").replace(/^'/, ""),
        data.email || "—",
        data.itemGifted || "Cash Gift",
        data.amountPaid || "",
        data.fileName || "Sent via WhatsApp",
        data.note || "—"
      ]]);

      var rcptBg = rcptRow % 2 === 0 ? "#ffffff" : "#fcf9f5";
      receiptSheet
        .getRange(rcptRow, 1, 1, 8)
        .setBackground(rcptBg)
        .setFontColor("#2c241b")
        .setFontFamily("Arial")
        .setFontSize(10)
        .setVerticalAlignment("middle")
        .setWrap(true)
        .setBorder(true, true, true, true, true, true, "#ebe3d5", SpreadsheetApp.BorderStyle.SOLID);
      receiptSheet.setRowHeight(rcptRow, 32);

      return jsonResponse({ success: true, action: "receipt", row: rcptRow });
    }

    if (sheet.getLastRow() < 3 || sheet.getRange("A3").getValue() !== "Seat Number") {
      setupLuxurySheetTemplate(sheet);
    }

    // Handle Door Check-In Update
    if (data.action === "checkin") {
      var lastRow = sheet.getLastRow();
      var updatedGuest = null;
      if (lastRow >= 4) {
        var rows = sheet.getRange(4, 1, lastRow - 3, 14).getValues();
        for (var i = 0; i < rows.length; i++) {
          var rowNum = i + 4;
          if (rows[i][13] === data.id || rows[i][0] === data.seatNumber) {
            var timeStr = Utilities.formatDate(new Date(), "Africa/Lagos", "MMM d, h:mm a");
            sheet
              .getRange(rowNum, 12)
              .setValue("✓ CHECKED IN (" + timeStr + ")")
              .setBackground("#dcfce7")
              .setFontColor("#15803d")
              .setFontWeight("bold");
            updatedGuest = rowToGuestObject(rows[i], true);
            break;
          }
        }
      }
      return jsonResponse({
        success: Boolean(updatedGuest),
        action: "checkin",
        guest: updatedGuest
      });
    }

    // Handle Registration with Atomic 300-Seat Allocation
    var existingGuests = readAllGuestsFromSheet(sheet);
    var normPhone = String(data.phone || "").replace(/\s+/g, "").replace(/^'/, "");
    var normEmail = String(data.email || "").trim().toLowerCase();

    var totalAllocated = 0;
    var maxSeatIndex = 0;

    for (var k = 0; k < existingGuests.length; k++) {
      var eg = existingGuests[k];
      totalAllocated += Number(eg.seat_count || 1);

      // Extract highest seat number index so seats never collide
      var matches = String(eg.seat_number || "").match(/\d+/g);
      if (matches) {
        for (var m = 0; m < matches.length; m++) {
          var numVal = parseInt(matches[m], 10);
          if (numVal > maxSeatIndex) maxSeatIndex = numVal;
        }
      }

      // Duplicate check by phone or email
      if (
        (normPhone && eg.phone.replace(/\s+/g, "") === normPhone) ||
        (normEmail && eg.email.toLowerCase() === normEmail)
      ) {
        return jsonResponse({
          success: true,
          alreadyRegistered: true,
          guest: eg,
          totalSeatsAllocated: totalAllocated,
          maxSeats: MAX_RECEPTION_SEATS
        });
      }
    }

    var partySize = Number(data.seatCount || 1);
    var remaining = MAX_RECEPTION_SEATS - totalAllocated;
    if (remaining <= 0) {
      return jsonResponse({
        success: false,
        error: "Reception seating is now full (" + MAX_RECEPTION_SEATS + "/" + MAX_RECEPTION_SEATS + " seats allocated)."
      });
    }
    if (partySize > remaining) {
      return jsonResponse({
        success: false,
        error: "Only " + remaining + " reception seat(s) remaining out of " + MAX_RECEPTION_SEATS + ". Please reduce your plus-ones."
      });
    }

    var tier = (data.guestType || "GENERAL").toUpperCase();
    var prefix = tier === "VIP" ? "VIP" : "R";
    var startSeat = maxSeatIndex + 1;
    var endSeat = startSeat + partySize - 1;
    var pad = function (n) {
      return ("000" + n).slice(-3);
    };
    var seatNumber =
      partySize === 1
        ? prefix + "-" + pad(startSeat)
        : prefix + "-" + pad(startSeat) + " to " + prefix + "-" + pad(endSeat);

    var nextRow = Math.max(sheet.getLastRow() + 1, 4);
    sheet.getRange(nextRow, 4).setNumberFormat("@");

    var registeredIso = data.registeredAt || new Date().toISOString();
    var formattedDate = Utilities.formatDate(
      new Date(registeredIso),
      "Africa/Lagos",
      "MMM d, yyyy · h:mm a"
    );

    var cleanPhone = String(data.phone || "").replace(/^'/, "");
    var guestId = data.id || Utilities.getUuid();

    var rowValues = [
      seatNumber,
      partySize,
      data.fullName || "",
      cleanPhone,
      data.email || "",
      tier,
      data.eventsAttending || "",
      Number(data.plusOnesCount || 0),
      data.plusOnesNames || "—",
      data.dietaryNote || "—",
      data.vipCodeUsed || "—",
      "PENDING",
      formattedDate,
      guestId
    ];

    sheet.getRange(nextRow, 1, 1, 14).setValues([rowValues]);
    styleGuestRow(sheet, nextRow, tier, "PENDING");

    // Email the guest their allocated Reception Seat Number
    if (data.email && data.email.indexOf("@") !== -1) {
      data.seatNumber = seatNumber;
      sendGuestSeatEmail(data);
    }

    var createdGuest = {
      id: guestId,
      full_name: data.fullName || "",
      phone: cleanPhone,
      email: data.email || "",
      guest_type: tier === "VIP" ? "vip" : "general",
      seat_number: seatNumber,
      seat_count: partySize,
      events_attending: data.eventsAttending ? String(data.eventsAttending).split(", ") : [],
      plus_ones: [],
      dietary_note: data.dietaryNote || "",
      vip_code_used: data.vipCodeUsed || null,
      checked_in: false,
      registered_at: registeredIso
    };

    return jsonResponse({
      success: true,
      alreadyRegistered: false,
      guest: createdGuest,
      seatNumber: seatNumber,
      totalSeatsAllocated: totalAllocated + partySize,
      maxSeats: MAX_RECEPTION_SEATS,
      row: nextRow
    });
  } catch (err) {
    return jsonResponse({ success: false, error: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

function readAllGuestsFromSheet(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 4) return [];
  var rows = sheet.getRange(4, 1, lastRow - 3, 14).getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 0; i--) {
    if (!rows[i][0] && !rows[i][2]) continue;
    list.push(rowToGuestObject(rows[i], false));
  }
  return list;
}

function rowToGuestObject(row, forceCheckedIn) {
  var statusStr = String(row[11] || "");
  var isCheckedIn = forceCheckedIn || statusStr.indexOf("CHECKED IN") !== -1;
  return {
    id: String(row[13] || row[0]),
    seat_number: String(row[0] || ""),
    seat_count: Number(row[1] || 1),
    full_name: String(row[2] || ""),
    phone: String(row[3] || ""),
    email: String(row[4] || ""),
    guest_type: String(row[5] || "GENERAL").toLowerCase() === "vip" ? "vip" : "general",
    events_attending: row[6] ? String(row[6]).split(", ") : [],
    plus_ones: [],
    dietary_note: String(row[9] || ""),
    vip_code_used: row[10] && row[10] !== "—" ? String(row[10]) : null,
    checked_in: isCheckedIn,
    registered_at: String(row[12] || new Date().toISOString())
  };
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function setupReceiptSheetTemplate(sheet) {
  sheet.clear();

  sheet.getRange("A1:H1").merge();
  sheet
    .getRange("A1")
    .setValue("EDEN27 GIFT & PAYMENT RECEIPTS  ·  OLOLADE & OLUWADUNSIN (ACCESS BANK: 0099629282)")
    .setBackground("#2c241b")
    .setFontColor("#f9f6f0")
    .setFontFamily("Georgia")
    .setFontSize(13)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 44);

  var headers = [
    "Submitted At",
    "Full Name",
    "Phone / WhatsApp",
    "Email Address",
    "Item Gifted",
    "Amount Paid (₦)",
    "Receipt File",
    "Note / Blessing"
  ];
  sheet.getRange(2, 1, 1, 8).setValues([headers]);
  sheet
    .getRange(2, 1, 1, 8)
    .setBackground("#c48b71")
    .setFontColor("#ffffff")
    .setFontFamily("Arial")
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setBorder(true, true, true, true, true, true, "#a87056", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(2, 34);
  sheet.setFrozenRows(2);

  var widths = [165, 200, 155, 210, 210, 140, 180, 260];
  for (var c = 0; c < widths.length; c++) {
    sheet.setColumnWidth(c + 1, widths[c]);
  }
  sheet.getRange("C3:C1000").setNumberFormat("@");
}

function setupLuxurySheetTemplate(sheet) {
  sheet.clear();

  sheet.getRange("A1:N1").merge();
  sheet
    .getRange("A1")
    .setValue("✦  EDEN27 WEDDING RECEPTION GUEST LIST  ·  OLOLADE & OLUWADUNSIN (IBADAN, NIGERIA)  ✦")
    .setBackground("#2c241b")
    .setFontColor("#f9f6f0")
    .setFontFamily("Georgia")
    .setFontSize(14)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");
  sheet.setRowHeight(1, 46);

  sheet.getRange("A2:C2").merge();
  sheet.getRange("A2").setFormula('="🪑 RECEPTION SEATS ALLOCATED: " & SUM(B4:B) & " / 300"');

  sheet.getRange("D2:F2").merge();
  sheet.getRange("D2").setFormula('="✨ SEATS REMAINING: " & (300 - SUM(B4:B))');

  sheet.getRange("G2:I2").merge();
  sheet.getRange("G2").setFormula('="👑 VIP REGISTRATIONS: " & COUNTIF(F4:F, "VIP")');

  sheet.getRange("J2:N2").merge();
  sheet.getRange("J2").setFormula('="✅ CHECKED IN AT DOOR: " & COUNTIF(L4:L, "✓*") & " / " & COUNTA(A4:A)');

  sheet
    .getRange("A2:N2")
    .setBackground("#f4ebe1")
    .setFontColor("#2c241b")
    .setFontFamily("Arial")
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setBorder(true, true, true, true, true, true, "#d8c7b8", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(2, 34);

  var headers = [
    "Seat Number",
    "Seats Reserved",
    "Full Name",
    "Phone Number",
    "Email Address",
    "Guest Tier",
    "Events Attending",
    "Plus-Ones",
    "Plus-Ones Names",
    "Dietary / Wishes",
    "VIP Code",
    "Check-In Status",
    "Registered At",
    "Guest ID"
  ];

  sheet.getRange(3, 1, 1, 14).setValues([headers]);
  sheet
    .getRange(3, 1, 1, 14)
    .setBackground("#c48b71")
    .setFontColor("#ffffff")
    .setFontFamily("Arial")
    .setFontSize(10)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setBorder(true, true, true, true, true, true, "#a87056", SpreadsheetApp.BorderStyle.SOLID);
  sheet.setRowHeight(3, 36);

  sheet.setFrozenRows(3);

  var widths = [135, 115, 210, 155, 220, 115, 250, 95, 190, 240, 105, 165, 165, 220];
  for (var c = 0; c < widths.length; c++) {
    sheet.setColumnWidth(c + 1, widths[c]);
  }

  sheet.getRange("D4:D1000").setNumberFormat("@");
}

function styleGuestRow(sheet, rowNum, tier, status) {
  var isEven = rowNum % 2 === 0;
  var baseBg = isEven ? "#ffffff" : "#fcf9f5";

  var rowRange = sheet.getRange(rowNum, 1, 1, 14);
  rowRange
    .setBackground(baseBg)
    .setFontColor("#2c241b")
    .setFontFamily("Arial")
    .setFontSize(10)
    .setVerticalAlignment("middle")
    .setWrap(true)
    .setBorder(true, true, true, true, true, true, "#ebe3d5", SpreadsheetApp.BorderStyle.SOLID);

  sheet.setRowHeight(rowNum, 34);

  sheet.getRange(rowNum, 1).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 2).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 4).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 6).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 8).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 11).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 12).setHorizontalAlignment("center");
  sheet.getRange(rowNum, 13).setHorizontalAlignment("center");

  sheet
    .getRange(rowNum, 1)
    .setBackground("#f9f1ea")
    .setFontColor("#b06949")
    .setFontFamily("Georgia")
    .setFontSize(11)
    .setFontWeight("bold");

  sheet.getRange(rowNum, 3).setFontWeight("bold");

  var tierCell = sheet.getRange(rowNum, 6);
  if (tier === "VIP") {
    tierCell.setBackground("#fef3c7").setFontColor("#92400e").setFontWeight("bold");
  } else {
    tierCell.setBackground("#f1f5f9").setFontColor("#475569").setFontWeight("bold");
  }

  var statusCell = sheet.getRange(rowNum, 12);
  if (String(status).indexOf("CHECKED IN") !== -1) {
    statusCell.setBackground("#dcfce7").setFontColor("#15803d").setFontWeight("bold");
  } else {
    statusCell.setBackground("#fffbeb").setFontColor("#b45309").setFontWeight("bold");
  }

  sheet.getRange(rowNum, 14).setFontColor("#9ca3af").setFontSize(8);
}

function sendGuestSeatEmail(data) {
  var subject =
    "Your Reception Seat Pass (" +
    data.seatNumber +
    ") — Ololade & Oluwadunsin (#Eden'27)";
  var inlineImages = {};
  var qrHtml = "";

  if (data.qrCodeDataUrl && data.qrCodeDataUrl.indexOf("base64,") !== -1) {
    var base64Data = data.qrCodeDataUrl.split("base64,")[1];
    var qrBlob = Utilities.newBlob(
      Utilities.base64Decode(base64Data),
      "image/png",
      "EDEN27-Ticket-QR.png"
    );
    inlineImages["qrCodeImg"] = qrBlob;
    qrHtml =
      '<div style="margin:24px 0;"><img src="cid:qrCodeImg" width="180" height="180" alt="Reception QR Pass" style="border:1px solid #eaddcf;border-radius:12px;padding:10px;background:#fff;" /></div>';
  }

  var htmlBody =
    '<div style="font-family:Georgia,serif;background-color:#f9f6f0;padding:36px 16px;color:#2c241b;">' +
    '<div style="max-width:540px;margin:0 auto;background:#ffffff;border:2px solid #c48b71;border-radius:20px;padding:36px 28px;text-align:center;">' +
    '<p style="font-family:sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#c48b71;margin:0 0 8px;">EDEN27 WEDDING CELEBRATION</p>' +
    '<h1 style="font-size:30px;margin:0 0 6px;color:#2c241b;font-weight:normal;">Ololade &amp; Oluwadunsin</h1>' +
    '<p style="font-size:14px;color:#6e5f53;margin:0 0 24px;">February 20, 2027 &middot; Seliat Hall, Felele Road, Ibadan</p>' +
    '<hr style="border:none;border-top:1px solid #eaddcf;margin:20px 0;" />' +
    '<p style="font-size:16px;line-height:1.6;color:#2c241b;">Dear <strong>' +
    data.fullName +
    "</strong>,</p>" +
    '<p style="font-size:15px;line-height:1.6;color:#55483d;">Thank you for registering to celebrate with us in Ibadan! Below is your official allocated seat pass for the Wedding Reception:</p>' +
    '<div style="background:#f9f6f0;border:1px solid #c48b71;border-radius:16px;padding:24px;margin:24px 0;">' +
    '<p style="font-family:sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8c7a6b;margin:0 0 8px;">ALLOCATED RECEPTION SEAT NUMBER</p>' +
    '<p style="font-size:44px;font-weight:bold;color:#c48b71;margin:0;">' +
    data.seatNumber +
    "</p>" +
    '<p style="font-family:sans-serif;font-size:12px;color:#6e5f53;margin:10px 0 0;">' +
    (data.seatCount || 1) +
    " Seat(s) Reserved &middot; Tier: " +
    (data.guestType || "GENERAL") +
    "</p>" +
    "</div>" +
    qrHtml +
    '<p style="font-size:13px;color:#6e5f53;margin-top:16px;">Please present this email or your QR code at the reception entrance in Ibadan for smooth check-in.</p>' +
    '<p style="margin-top:24px;"><a href="https://eden27.com/schedule" style="display:inline-block;background:#c48b71;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:99px;font-family:sans-serif;font-size:13px;">View Wedding Schedule &amp; Venue Details</a></p>' +
    "</div>" +
    "</div>";

  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    htmlBody: htmlBody,
    inlineImages: inlineImages,
    name: "Ololade & Oluwadunsin (#Eden'27)",
  });
}
