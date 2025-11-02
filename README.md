# AR-VR-Website


```
for scripts of google form use 
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  const timestamp = new Date();
  const fullName = data.fullName;
  const enrollemnt = data.enrollemnt;
  const email = data.email;

  sheet.appendRow([timestamp, fullName,enrollemnt, email]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

and deploy 