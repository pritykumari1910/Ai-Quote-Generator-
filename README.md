# 🧠 AI Quote Generator

An **AI-powered Quote Generator** web app built with **HTML, CSS, JavaScript**, and a lightweight **Express.js backend**.
It allows users to generate motivational, funny, or calm quotes — either from an online API or via a local fallback “AI-style” generator.

---

## 🚀 Features

* 🎯 **Generate random quotes** from API or local AI
* 🤖 **AI Quote Mode** with tone and length customization
* 💾 **Save favorite quotes** locally (browser storage)
* 🔊 **Text-to-speech** support
* 🐦 **Tweet quotes** directly
* 📋 **Copy to clipboard**
* ⚡ **Offline fallback support** (works even without internet)
* 💻 Fully responsive and elegant UI

---

## 🧩 Technologies Used

**Frontend:**

* HTML5
* CSS3
* JavaScript (ES6)

**Backend:**

* Node.js
* Express.js
* CORS
* (Optional) `node-fetch` for online quote APIs

---

## 📦 Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/ai-quote-generator.git
cd ai-quote-generator
```

### 2️⃣ Install Dependencies

```bash
npm install express cors
```

> *(Optional)* Install `node-fetch` if you’re using external quote APIs:

```bash
npm install node-fetch
```

### 3️⃣ Run the Backend Server

```bash
node server.js
```

Server runs on
👉 `http://localhost:3000`

### 4️⃣ Open the Frontend

Open `index.html` in your browser.

---

## 🧠 Usage

1. Click **“New Quote”** → Fetches a random quote from DummyJSON API
2. Click **“AI Quote”** → Generates AI-style quote locally
3. Choose **Tone** → Motivational / Funny / Calm
4. Adjust **Length Slider** → Short or long quotes
5. Save, Copy, Tweet, or Listen to your favorite quotes!

---

## 🧩 API Endpoints

| Method | Endpoint | Description            |
| :----: | :------- | :--------------------- |
| `POST` | `/quote` | Returns AI-style quote |

**Request Body Example**

```json
{
  "tone": "motivational",
  "length": 25
}
```

**Response Example**

```json
{
  "text": "Believe in yourself — even the stars need darkness to shine.",
  "author": "AI Generator"
}
```

---

## 💡 Troubleshooting

### ❌ `EAI_AGAIN` or `FetchError`

Means your system couldn’t reach external API.
➡️ Use the **offline fallback server.js** (included in this repo).

### ❌ “Running scripts is disabled on this system”

Run PowerShell as **Administrator**, then execute:

```bash
Set-ExecutionPolicy RemoteSigned
```

---

## 📸 Preview

<img width="1851" height="870" alt="image" src="https://github.com/user-attachments/assets/e762a4a9-9fd1-4701-a82a-6b30a9e140fb" />


---

## 👩‍💻 Author

**Prity Kumari**
📧 [[your.email@example.com](mailto:your.email@example.com)]
🌐 [Portfolio](https://portfoliio-nu.vercel.app/)
💼 [LinkedIn](https://www.linkedin.com/in/your-profile)
💻 [GitHub](https://github.com/your-username)

---

## 📜 License

This project is licensed under the **MIT License** — free for personal and commercial use.
