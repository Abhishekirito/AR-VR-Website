## ⚙️ Setup Instructions

### 1️⃣ Clone or Download
Clone this repository or download the project ZIP.

git clone https://github.com/yourusername/vr-learning-summit.git
Then open the project folder in VS Code or any code editor.

2️⃣ Connect Your Google Sheet to SheetDB
Go to https://sheetdb.io

Click “Create New API”

Sign in with your Google account

Choose your Google Sheet (make sure the first row has headers like below):

fullName | enrollment | email
Copy your API URL (it will look like this):

https://sheetdb.io/api/v1/abcd1234
3️⃣ Add Your SheetDB API URL
Open script.js and scroll down to the Form Submission Logic section.

You’ll find this line (around the end of the file):

const scriptURL = "https://sheetdb.io/api/v1/z3n3wo5sx797z"; // your unique endpoint
🔹 Replace it with your own SheetDB API URL, e.g.:

const scriptURL = "https://sheetdb.io/api/v1/abcd1234";
That’s it!
Now your form data will be sent directly to your Google Sheet.

4️⃣ Run the Website
Open index.html in your browser, or use VS Code Live Server:

npm install -g live-server
live-server
Submit the registration form — your entries should instantly appear in your connected Google Sheet.
