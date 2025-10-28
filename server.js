import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const fallbackQuotes = [
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Dream big. Start small. Act now.", author: "Robin Sharma" },
];

app.post("/quote", async (req, res) => {
  // We still accept tone and length, even though we don't use them
  // This is where you would add real AI logic later
  const { tone, length } = req.body;

  try {
    //
    // --- THIS IS THE FIX ---
    // We're using dummyjson.com because api.quotable.io was failing.
    // This is the same API your "New Quote" button uses.
    //
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    // We must send 'text' and 'author' back, but dummyjson provides 'quote'
    // So we map 'data.quote' to 'text'
    res.json({ text: data.quote, author: data.author });
    //
    // --- END OF FIX ---
    //

  } catch (err) {
    console.error("Error fetching quote:", err.message);
    // Use fallback quote if API fails
    const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
    res.json(random);
  }
});

app.listen(3000, () => console.log("✅ Free Quote API running on http://localhost:3000"));