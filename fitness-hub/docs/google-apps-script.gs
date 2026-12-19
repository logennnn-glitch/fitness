/**
 * Fitness Hub lead capture -> Google Sheet
 *
 * 1. Create a Google Sheet. Add a header row: Timestamp | Name | Phone | Plan | Partner | Source
 * 2. In the Sheet: Extensions > Apps Script. Paste this file. Set SECRET (optional) below.
 * 3. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone.
 * 4. Copy the Web app URL into Vercel as GOOGLE_SHEET_WEBHOOK_URL (and LEAD_WEBHOOK_SECRET if you set one).
 */
const SECRET = ""; // optional. Must match LEAD_WEBHOOK_SECRET in Vercel.

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) {
      return ContentService.createTextOutput("forbidden");
    }
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date(data.timestamp || Date.now()),
      data.name || "",
      "'" + (data.phone || ""),
      data.plan || "",
      data.partner || "",
      data.source || "",
    ]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  }
}
