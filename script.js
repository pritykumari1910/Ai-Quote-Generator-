const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuote');
const aiQuoteBtn = document.getElementById('aiQuote');
const copyBtn = document.getElementById('copyQuote');
const tweetBtn = document.getElementById('tweetQuote');
const saveBtn = document.getElementById('saveQuote');
const clearSavedBtn = document.getElementById('clearSaved');
const speechBtn = document.getElementById('speech');
const loadingEl = document.getElementById('loading');
const toneSelect = document.getElementById('tone');
const lengthRange = document.getElementById('length');
const savedList = document.getElementById('savedList');

let savedQuotes = [];
const STORAGE_KEY = 'prity_ai_quotes_v2';
const BACKEND_URL = "http://localhost:3000/quote"; // Change when deploying

function setLoading(on){ loadingEl.hidden = !on; }

function renderQuote(text, author){
  quoteText.textContent = text;
  quoteAuthor.textContent = author ? `— ${author}` : '— Unknown';
}

function renderSaved(){
  savedList.innerHTML = savedQuotes.length
    ? savedQuotes.map(q => `
        <div class="saved-item">
          <div style="flex:1"><div style="font-weight:600">${q.text}</div><small>${q.author}</small></div>
          <button class="btn ghost" onclick="navigator.clipboard.writeText('${q.text} — ${q.author}')">Copy</button>
        </div>`).join('')
    : '<div class="muted">No saved quotes yet.</div>';
}

function loadFromStorage(){
  const data = localStorage.getItem(STORAGE_KEY);
  savedQuotes = data ? JSON.parse(data) : [];
  renderSaved();
}
function saveToStorage(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedQuotes));
}

async function fetchNewQuote(){
  setLoading(true);
  try {
    const res = await fetch('https://dummyjson.com/quotes/random');
    const data = await res.json();
    renderQuote(data.quote || data.content, data.author);
  } catch {
    renderQuote('Failure is simply the opportunity to begin again, this time more intelligently.', 'Henry Ford');
  } finally { setLoading(false); }
}

async function fetchAIQuote(){
  setLoading(true);
  const tone = toneSelect.value;
  const length = parseInt(lengthRange.value, 10);

  try {
    const res = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tone, length })
    });
    const data = await res.json();
    renderQuote(data.text, data.author);
  } catch (e) {
    renderQuote("AI quote generation failed. Try again or check server.", "System");
  } finally { setLoading(false); }
}

newQuoteBtn.onclick = fetchNewQuote;
aiQuoteBtn.onclick = fetchAIQuote;
copyBtn.onclick = () => navigator.clipboard.writeText(`${quoteText.textContent} ${quoteAuthor.textContent}`);
tweetBtn.onclick = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${quoteText.textContent} ${quoteAuthor.textContent}`)}`);
saveBtn.onclick = () => {
  savedQuotes.push({ text: quoteText.textContent, author: quoteAuthor.textContent });
  saveToStorage(); renderSaved();
};
clearSavedBtn.onclick = () => { savedQuotes=[]; saveToStorage(); renderSaved(); };
speechBtn.onclick = () => {
  const utter = new SpeechSynthesisUtterance(`${quoteText.textContent} ${quoteAuthor.textContent}`);
  speechSynthesis.speak(utter);
};

loadFromStorage();
fetchNewQuote();
