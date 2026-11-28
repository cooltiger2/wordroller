// Merriam-Webster Learner's Dictionary API
// Get a free key at https://dictionaryapi.com (1,000 calls/day)
const API_KEY = "fb73fd39-7378-4c5e-aa5a-e1b3b790211f";
const API_BASE = "https://www.dictionaryapi.com/api/v3/references/learners/json";

// Fallback pool used if the API is unreachable or the key isn't set
const FALLBACK_WORDS = [
  { word: "zephyr", score: 92 },
  { word: "quixotic", score: 88 },
  { word: "ephemeral", score: 85 },
  { word: "serendipity", score: 82 },
  { word: "petrichor", score: 90 },
  { word: "luminous", score: 60 },
  { word: "mellifluous", score: 87 },
  { word: "obfuscate", score: 78 },
  { word: "juxtapose", score: 75 },
  { word: "cacophony", score: 80 },
  { word: "benevolent", score: 55 },
  { word: "ubiquitous", score: 70 },
  { word: "halcyon", score: 86 },
  { word: "ineffable", score: 84 },
  { word: "gossamer", score: 83 },
  { word: "voracious", score: 65 },
  { word: "quintessential", score: 72 },
  { word: "labyrinthine", score: 89 },
  { word: "nostalgia", score: 50 },
  { word: "xenophile", score: 91 }
];

function rarityLabel(score) {
  if (score >= 90) return { label: "LEGENDARY", cls: "legendary" };
  if (score >= 80) return { label: "EPIC", cls: "epic" };
  if (score >= 70) return { label: "RARE", cls: "rare" };
  if (score >= 60) return { label: "UNCOMMON", cls: "uncommon" };
  return { label: "COMMON", cls: "common" };
}

function scoreFactors(word) {
  const factors = [];
  const lower = word.toLowerCase();
  if (lower.includes("z")) factors.push("Contains Z (+15)");
  if (lower.includes("q")) factors.push("Contains Q (+15)");
  if (lower.includes("x")) factors.push("Contains X (+12)");
  if (lower.endsWith("i")) factors.push("Ends in I (+8)");
  if (!/[aeiou]/.test(lower)) factors.push("No vowels (+20)");
  else {
    const vowels = lower.match(/[aeiou]/g) || [];
    if (vowels.length <= 2) factors.push("Few vowels (+6)");
  }
  if (lower.length >= 10) factors.push("Long word (+5)");
  if (/(.)\1/.test(lower)) factors.push("Repeated letter (+4)");
  return factors;
}

function todaySeed() {
  const today = new Date().toDateString();
  return today.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
}

function pickFallback() {
  const seed = todaySeed();
  return FALLBACK_WORDS[seed % FALLBACK_WORDS.length];
}

async function fetchDefinition(word) {
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") return null;
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(word)}?key=${API_KEY}`);
    if (!res.ok) return null;
    const data = await res.json();
    // Learner's API returns an array of entries; grab the first one's short definition
    if (Array.isArray(data) && data[0] && data[0].shortdef) {
      return data[0].shortdef[0] || null;
    }
    return null;
  } catch (e) {
    return null;
  }
}

async function rollWord() {
  const card = document.getElementById("wordCard");
  const today = new Date().toDateString();
  card.innerHTML = `<div class="loading">Rolling your word...</div>`;

  const fallback = pickFallback();
  const definition = await fetchDefinition(fallback.word);
  const meaning = definition || "Definition unavailable — check your API key.";
  const rarity = rarityLabel(fallback.score);
  const factors = scoreFactors(fallback.word);

  card.innerHTML = `
    <div class="word">${fallback.word}</div>
    <div class="rarity ${rarity.cls}">${rarity.label} · ${fallback.score}</div>
    <div class="meaning">${meaning}</div>
    <div class="factors">${factors.map(f => `<span class="factor">${f}</span>`).join("")}</div>
  `;

  document.getElementById("date").textContent = today;
}

document.getElementById("rollBtn").addEventListener("click", rollWord);
rollWord();
