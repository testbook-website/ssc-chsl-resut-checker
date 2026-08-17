/**
 * Google Apps Script for SSC CHSL Result Logger
 * 
 * This script simply logs student form submissions into your Google Sheet.
 * Qualification checking is handled directly in the widget!
 */

function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet();
    let submissionsSheet = sheet.getSheetByName("Submissions") || sheet.getActiveSheet();
    
    // Set headers if the sheet is empty
    if (submissionsSheet.getLastRow() === 0) {
      submissionsSheet.appendRow(["Timestamp", "Name", "Mobile Number", "Roll Number", "Status"]);
      submissionsSheet.getRange("A1:E1").setFontWeight("bold");
    }
    
    // Get parameters from request
    const name = e.parameter.name || "";
    const mobile = e.parameter.mobile || "";
    const rollNumber = e.parameter.rollNumber || "";
    const status = e.parameter.status || "";
    
    if (name && mobile && rollNumber) {
      // Record submission
      submissionsSheet.appendRow([new Date(), name, "'" + mobile, "'" + rollNumber, status]);
    }
    
    const result = { success: true };
    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    const errorResult = { success: false, error: error.message };
    return ContentService.createTextOutput(JSON.stringify(errorResult))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeader("Access-Control-Allow-Origin", "*")
    .setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    .setHeader("Access-Control-Allow-Headers", "Content-Type");
}
