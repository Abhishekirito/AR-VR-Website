# AR-VR-Website


# 🎓 Google Sheets Registration Setup Guide

This guide explains how to connect your HTML + JS registration form directly to **Google Sheets** using **Google Apps Script** — no backend server required.

---

## 🚀 1. Create Your Google Sheet
1. Go to [Google Sheets](https://sheets.google.com/).
2. Create a new sheet and rename it (e.g. `AltReality Registrations`).
3. In Row 1, add headers:


---

## ⚙️ 2. Open Apps Script
1. From your sheet, click **Extensions → Apps Script**.
2. Delete the default `myFunction()` and paste the following code:

```js
function doPost(e) {
  try {
    if (!e.postData || !e.postData.contents) {
      return respond("error", "No data received");
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    const timestamp = new Date();
    const fullName = (data.fullName || "").trim();
    const enrollment = (data.enrollemnt || "").trim();
    const email = (data.email || "").trim();

    if (!fullName || !enrollment || !email) {
      return respond("error", "Missing fields");
    }

    // prevent spam (same email within 1 minute)
    const cache = CacheService.getScriptCache();
    const key = `registered_${email}`;
    if (cache.get(key)) {
      return respond("error", "Too many requests. Please wait a minute.");
    }
    cache.put(key, "1", 60);

    // append to sheet
    sheet.appendRow([timestamp, fullName, enrollment, email]);

    return respond("success", "Registered successfully");
  } catch (err) {
    console.error("Error:", err);
    return respond("error", "Internal server error");
  }
}

function respond(status, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ status, message }))
    .setMimeType(ContentService.MimeType.JSON);
}

```


🌐 3. Deploy as a Web App

Click Deploy → New deployment.

Under Select type, choose Web app.

Set:

Execute as: Me (your account)

Who has access: Anyone

Click Deploy and Authorize the script.

Copy the generated Web App URL — it looks like:

https://script.google.com/macros/s/AKfycbxExample12345/exec

