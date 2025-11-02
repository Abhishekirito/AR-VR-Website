## 🧠 Project Overview

This website allows users to register for the event using a modern UI.  
The registration form sends user data (Full Name, Enrollment Number, and Email) directly to a connected **Google Sheet** through the **SheetDB API**, with success and error popups.

---

## 📂 Project Structure

```
📁 project-root/
├── index.html         # Main HTML file (contains modal & form markup)
├── style.css          # All design and animations (Aurora, modal, etc.)
├── script.js          # Core logic (carousel, modal, form integration)
└── README.md          # Documentation (this file)
```
---

## ⚙️ Setup Instructions

### 1️⃣ Clone or Download
Clone this repository or download the project ZIP.

Then open the project folder in VS Code or any code editor.

---

### 2️⃣ Connect Your Google Sheet to SheetDB

1. Go to [https://sheetdb.io](https://sheetdb.io)
2. Click **“Create New API”**
3. Sign in with your Google account
4. Choose your Google Sheet (make sure the first row has headers like below):
   ```
   fullName | enrollment | email
   ```
5. Copy your API URL (it will look like this):

   ```
   https://sheetdb.io/api/v1/abcd1234
   ```

---

### 3️⃣ Add Your SheetDB API URL

Open **`script.js`** and scroll down to the **Form Submission Logic** section.

You’ll find this line (around the end of the file):

```js
const scriptURL = "https://sheetdb.io/api/v1/xxxxxx"; // your unique endpoint
```

🔹 Replace it with **your own SheetDB API URL**, e.g.:

```js
const scriptURL = "https://sheetdb.io/api/v1/abcd1234";
```

That’s it!  
Now your form data will be sent directly to your Google Sheet.

---

### 4️⃣ Run the Website

Open **`index.html`** in your browser, or use VS Code Live Server:

```bash
npm install -g live-server
live-server
```

Submit the registration form — your entries should instantly appear in your connected Google Sheet.

---

## 🧾 License

This project is open-source and free to use for educational or personal purposes.

---

### 👨‍💻 Author
**Abhishek**  
Project: *AR/VR Club Website with SheetDB Integration*

---

> 💡 Tip: You don’t need Google Apps Script or any backend setup — SheetDB handles the CORS and API connection for you.
