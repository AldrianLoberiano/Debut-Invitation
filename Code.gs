function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const sheet = getOrCreateRsvpSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Attendance", "Guests", "Message"]);
    }

    sheet.appendRow([
      payload.timestamp || new Date(),
      payload.name || "",
      payload.attendance || "",
      payload.guests || 1,
      payload.message || ""
    ]);

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.message });
  }
}

function getOrCreateRsvpSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName("RSVP");

  if (!sheet) {
    sheet = spreadsheet.insertSheet("RSVP");
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Attendance", "Guests", "Message"]);
  }

  return sheet;
}

function doGet() {
  return jsonResponse({ ok: true });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
