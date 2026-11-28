const WORDS = [
  { word: "zephyr", meaning: "A soft, gentle breeze.", score: 92 },
  { word: "quixotic", meaning: "Exceedingly idealistic; unrealistic and impractical.", score: 88 },
  { word: "ephemeral", meaning: "Lasting for a very short time.", score: 85 },
  { word: "serendipity", meaning: "Finding something good without looking for it.", score: 82 },
  { word: "petrichor", meaning: "The smell of earth after rain.", score: 90 },
  { word: "luminous", meaning: "Giving off light; bright or shining.", score: 60 },
  { word: "mellifluous", meaning: "Sweet or musical; pleasant to hear.", score: 87 },
  { word: "obfuscate", meaning: "To deliberately make something unclear.", score: 78 },
  { word: "juxtapose", meaning: "To place side by side for contrast.", score: 75 },
  { word: "cacophony", meaning: "A harsh, discordant mixture of sounds.", score: 80 },
  { word: "benevolent", meaning: "Well-meaning and kindly.", score: 55 },
  { word: "ubiquitous", meaning: "Present, appearing, or found everywhere.", score: 70 },
  { word: "halcyon", meaning: "Denoting a period of time that was idyllically happy and peaceful.", score: 86 },
  { word: "ineffable", meaning: "Too great or extreme to be expressed in words.", score: 84 },
  { word: "gossamer", meaning: "Light, delicate, and insubstantial.", score: 83 },
  { word: "voracious", meaning: "Having a very eager approach to an activity.", score: 65 },
  { word: "quintessential", meaning: "Representing the most perfect example of something.", score: 72 },
  { word: "labyrinthine", meaning: "Complicating and confusing like a maze.", score: 89 },
  { word: "nostalgia", meaning: "A sentimental longing for the past.", score: 50 },
  { word: "xenophile", meaning: "An attraction to foreign peoples, cultures, or customs.", score: 91 }
];

function rarityLabel(score) {
  if (score >= 90) return { label: "LEGENDARY", cls: "legendary" };
  if (score >= 80) return { label: "EPIC", cls: "epic" };
  if (score >= 70) return { label: "RARE", cls: "rare" };
  if (score >= 60) return { label: "UNCOMMON", cls: "uncommon" };
  return { label: "COMMON", cls: "common" };
}

function scoreFactors(entry) {
  const factors = [];
  const lower = entry.word.toLowerCase();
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

function rollWord() {
  const card = document.getElementById("wordCard");
  const today = new Date().toDateString();
  const seed = today.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const entry = WORDS[seed % WORDS.length];
  const rarity = rarityLabel(entry.score);
  const factors = scoreFactors(entry);

  card.innerHTML = `
    <div class="word">${entry.word}</div>
    <div class="rarity ${rarity.cls}">${rarity.label} · ${entry.score}</div>
    <div class="meaning">${entry.meaning}</div>
    <div class="factors">${factors.map(f => `<span class="factor">${f}</span>`).join("")}</div>
  `;

  document.getElementById("date").textContent = today;
}

document.getElementById("rollBtn").addEventListener("click", rollWord);
rollWord();