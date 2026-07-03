/* =========================================================
   Quiz Game Show — script.js
   Vanilla JavaScript · Event-Driven Programming demo
   Concepts: DOM manipulation, event listeners, Drag & Drop
   API, setInterval timers, conditionals, arrays/objects,
   loops, functions, randomization, Local Storage, dynamic UI.
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. QUESTION BANK  (arrays of objects, multiple categories)
   Each level pulls a subset; every question has one answer
   plus a hint clue. All questions are Information Technology
   themed. IT sub-categories: Programming, Networking,
   Hardware, Security, Databases, Web.
   --------------------------------------------------------- */
const QUESTION_BANK = [
  // --- Programming ---
  { category: "Programming", q: "What does 'OOP' stand for?", a: "Object-Oriented Programming", hint: "Classes and objects." },
  { category: "Programming", q: "Which symbol starts a single-line comment in JavaScript?", a: "//", hint: "Two slashes." },
  { category: "Programming", q: "What data structure works on Last-In-First-Out?", a: "Stack", hint: "Think of a pile of plates." },
  { category: "Programming", q: "What keyword declares a constant in JavaScript?", a: "const", hint: "It cannot be reassigned." },
  { category: "Programming", q: "What does 'IDE' stand for?", a: "Integrated Development Environment", hint: "Where you write and run code." },
  { category: "Programming", q: "What is a reusable block of code called?", a: "Function", hint: "You can call it many times." },

  // --- Networking ---
  { category: "Networking", q: "What does 'IP' stand for in IP address?", a: "Internet Protocol", hint: "Every device on a network gets one." },
  { category: "Networking", q: "What does 'HTTP' stand for?", a: "HyperText Transfer Protocol", hint: "Used to load web pages." },
  { category: "Networking", q: "What device connects multiple networks together?", a: "Router", hint: "It routes data between networks." },
  { category: "Networking", q: "What does 'DNS' translate domain names into?", a: "IP Address", hint: "Like a phone book for the web." },
  { category: "Networking", q: "What does 'LAN' stand for?", a: "Local Area Network", hint: "A network in one building." },
  { category: "Networking", q: "What is the default port number for HTTPS?", a: "443", hint: "HTTP is 80; secure is higher." },

  // --- Hardware ---
  { category: "Hardware", q: "What does 'CPU' stand for?", a: "Central Processing Unit", hint: "The computer's brain." },
  { category: "Hardware", q: "What temporary memory loses data when powered off?", a: "RAM", hint: "Random Access Memory." },
  { category: "Hardware", q: "What component renders graphics and images?", a: "GPU", hint: "Great for gaming and AI." },
  { category: "Hardware", q: "What storage device has no moving parts?", a: "SSD", hint: "Faster than a hard drive." },
  { category: "Hardware", q: "What does 'USB' stand for?", a: "Universal Serial Bus", hint: "You plug flash drives into it." },
  { category: "Hardware", q: "What is the main circuit board of a computer?", a: "Motherboard", hint: "Everything connects to it." },

  // --- Security ---
  { category: "Security", q: "What software disguises itself as legitimate but is harmful?", a: "Trojan", hint: "Named after a wooden horse." },
  { category: "Security", q: "What is a fraudulent attempt to steal login details via fake emails?", a: "Phishing", hint: "Sounds like a fishing sport." },
  { category: "Security", q: "What barrier filters incoming and outgoing network traffic?", a: "Firewall", hint: "It blocks unwanted connections." },
  { category: "Security", q: "What process scrambles data so only authorized users can read it?", a: "Encryption", hint: "Turns text into ciphertext." },
  { category: "Security", q: "What does '2FA' add to a login besides a password?", a: "Second Factor", hint: "Often a code on your phone." },
  { category: "Security", q: "Malware that locks files and demands payment is called?", a: "Ransomware", hint: "It holds data hostage." },

  // --- Databases ---
  { category: "Databases", q: "What does 'SQL' stand for?", a: "Structured Query Language", hint: "Used to query databases." },
  { category: "Databases", q: "What uniquely identifies each row in a table?", a: "Primary Key", hint: "No duplicates allowed." },
  { category: "Databases", q: "What SQL command retrieves data from a table?", a: "SELECT", hint: "It reads rows." },
  { category: "Databases", q: "What type of database stores data in tables with rows and columns?", a: "Relational", hint: "MySQL and PostgreSQL are examples." },
  { category: "Databases", q: "What popular NoSQL database stores JSON-like documents?", a: "MongoDB", hint: "Its name hints at 'humongous'." },

  // --- Web ---
  { category: "Web", q: "What language structures the content of web pages?", a: "HTML", hint: "HyperText Markup Language." },
  { category: "Web", q: "What language styles the look of web pages?", a: "CSS", hint: "Cascading Style Sheets." },
  { category: "Web", q: "What scripting language runs in the browser?", a: "JavaScript", hint: "Not the same as Java!" },
  { category: "Web", q: "What does 'URL' stand for?", a: "Uniform Resource Locator", hint: "The address of a web page." },
  { category: "Web", q: "What small file stores data in your browser between visits?", a: "Cookie", hint: "Tasty-sounding web storage." },
];

/* ---------------------------------------------------------
   2. LEVEL CONFIGURATION
   Higher levels: more questions, less time, fewer hints.
   --------------------------------------------------------- */
const LEVELS = [
  { id: 1, name: "Easy",   time: 60, questions: 4, hints: 3, decoys: 2 },
  { id: 2, name: "Medium", time: 45, questions: 5, hints: 2, decoys: 3 },
  { id: 3, name: "Hard",   time: 30, questions: 6, hints: 2, decoys: 4 },
];

const POINTS_CORRECT = 10;
const BONUS_ALL_CORRECT = 20;
const STORAGE_KEY = "quizGameShow.save.v1";

/* ---------------------------------------------------------
   3. GAME STATE
   --------------------------------------------------------- */
const state = {
  levelIndex: 0,
  score: 0,
  timeLeft: 0,
  timerId: null,
  hintsLeft: 0,
  playerName: "Player",
  rounds: [],       // current level's questions {question object + id + placed}
  answerCards: [],  // {id, text, correctFor|null(decoy), eliminated}
  submitted: false,
};

/* ---------------------------------------------------------
   4. DOM SHORTCUTS
   --------------------------------------------------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const screens = {
  home: $("#home-screen"),
  instructions: $("#instructions-screen"),
  game: $("#game-screen"),
  result: $("#result-screen"),
};

/* ---------------------------------------------------------
   5. UTILITIES  (randomization, helpers)
   --------------------------------------------------------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr, count) {
  return shuffle(arr).slice(0, count);
}

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function toast(message, type = "") {
  const el = $("#toast");
  el.textContent = message;
  el.className = "toast show " + type;
  clearTimeout(el._t);
  el._t = setTimeout(() => (el.className = "toast " + type), 1800);
}

/* ---------------------------------------------------------
   6. SOUND EFFECTS  (generated with Web Audio API so no
   external files are required; still "optional" audio).
   --------------------------------------------------------- */
let audioCtx = null;
function beep(freq = 440, duration = 0.12, type = "sine", volume = 0.15) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = volume;
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) { /* audio not supported; ignore */ }
}
const sfx = {
  click:   () => beep(320, 0.07, "triangle", 0.12),
  correct: () => { beep(660, 0.1, "sine", 0.18); setTimeout(() => beep(880, 0.12, "sine", 0.18), 90); },
  wrong:   () => beep(180, 0.25, "sawtooth", 0.16),
  tick:    () => beep(760, 0.05, "square", 0.08),
  win:     () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.16, "sine", 0.2), i * 130)); },
};

/* ---------------------------------------------------------
   7. LOCAL STORAGE
   --------------------------------------------------------- */
function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return { highScore: 0, levelsCompleted: 0, playerName: "", bestTime: null };
}

function persistSave(save) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ }
}

function refreshHomeStats() {
  const save = loadSave();
  $("#hs-score").textContent = save.highScore || 0;
  $("#hs-levels").textContent = save.levelsCompleted || 0;
  $("#hs-time").textContent = save.bestTime != null ? save.bestTime + "s" : "--";
  if (save.playerName) $("#player-name").value = save.playerName;
}

/* ---------------------------------------------------------
   8. GAME FLOW
   --------------------------------------------------------- */
function startGame() {
  const nameInput = $("#player-name").value.trim();
  state.playerName = nameInput || "Player";
  const save = loadSave();
  save.playerName = state.playerName;
  persistSave(save);

  state.levelIndex = 0;
  state.score = 0;
  loadLevel();
  showScreen("game");
}

function loadLevel() {
  const cfg = LEVELS[state.levelIndex];
  state.submitted = false;
  state.hintsLeft = cfg.hints;
  state.timeLeft = cfg.time;

  // Build this round's questions (randomized across categories)
  const chosen = pickRandom(QUESTION_BANK, cfg.questions);
  state.rounds = chosen.map((q, i) => ({ ...q, id: "q" + i, placedCardId: null }));

  // Build answer cards: correct answers + decoys from other questions
  const correctCards = state.rounds.map((r, i) => ({
    id: "c" + i,
    text: r.a,
    correctFor: r.id,
    eliminated: false,
  }));

  const decoyPool = QUESTION_BANK
    .filter((q) => !chosen.includes(q))
    .map((q) => q.a);
  const decoys = pickRandom([...new Set(decoyPool)], cfg.decoys).map((text, i) => ({
    id: "d" + i,
    text,
    correctFor: null,
    eliminated: false,
  }));

  state.answerCards = shuffle([...correctCards, ...decoys]);

  renderLevel();
  startTimer();
  updateHUD();
}

/* ---------------------------------------------------------
   9. RENDERING  (dynamic DOM creation)
   --------------------------------------------------------- */
function renderLevel() {
  const cfg = LEVELS[state.levelIndex];

  // Reset banners / buttons
  $("#hint-banner").classList.add("hidden");
  $("#submit-btn").disabled = false;
  $("#hint-btn").disabled = false;

  // Questions + drop zones
  const list = $("#questions-list");
  list.innerHTML = "";
  state.rounds.forEach((r) => {
    const row = document.createElement("div");
    row.className = "question-row";

    const head = document.createElement("div");
    head.className = "q-head";
    const cat = document.createElement("span");
    cat.className = "q-cat cat-" + r.category.toLowerCase();
    cat.textContent = r.category;
    const qtext = document.createElement("span");
    qtext.className = "q-text";
    qtext.textContent = r.q;
    head.append(cat, qtext);

    const zone = document.createElement("div");
    zone.className = "drop-zone";
    zone.dataset.qid = r.id;
    zone.textContent = "Drop answer here";
    attachDropZoneEvents(zone);

    row.append(head, zone);
    list.appendChild(row);
  });

  // Answer bank
  renderAnswerBank();
}

function renderAnswerBank() {
  const bank = $("#answers-bank");
  bank.innerHTML = "";

  state.answerCards.forEach((card) => {
    // Skip cards currently placed in a zone
    const placedZone = state.rounds.find((r) => r.placedCardId === card.id);
    if (placedZone) return;
    bank.appendChild(buildCardEl(card));
  });
}

function buildCardEl(card) {
  const el = document.createElement("div");
  el.className = "answer-card" + (card.eliminated ? " eliminated" : "");
  el.textContent = card.text;
  el.dataset.cid = card.id;
  el.draggable = !state.submitted && !card.eliminated;
  attachCardEvents(el);
  return el;
}

function updateHUD() {
  const cfg = LEVELS[state.levelIndex];
  $("#hud-level").textContent = `${cfg.id} · ${cfg.name}`;
  $("#hud-score").textContent = state.score;
  const matched = state.rounds.filter((r) => r.placedCardId).length;
  $("#hud-matched").textContent = `${matched} / ${state.rounds.length}`;
  $("#hint-count").textContent = state.hintsLeft;
  $("#hint-btn").disabled = state.hintsLeft <= 0 || state.submitted;

  const pct = state.rounds.length ? (matched / state.rounds.length) * 100 : 0;
  $("#progress-bar").style.width = pct + "%";
}

/* ---------------------------------------------------------
   10. DRAG & DROP EVENTS  (the core event-driven demo)
   Events: dragstart, dragend, dragenter, dragover,
   dragleave, drop  — plus click/mouseover feedback.
   --------------------------------------------------------- */
let draggedCardId = null;

function attachCardEvents(el) {
  el.addEventListener("dragstart", (e) => {
    if (state.submitted) return e.preventDefault();
    draggedCardId = el.dataset.cid;
    el.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", draggedCardId);
    sfx.click();
  });

  el.addEventListener("dragend", () => {
    el.classList.remove("dragging");
    draggedCardId = null;
  });

  // mouseover feedback (subtle sound cue)
  el.addEventListener("mouseover", () => {
    if (!state.submitted) el.style.borderLeftColor = "#21c17a";
  });
  el.addEventListener("mouseout", () => {
    el.style.borderLeftColor = "";
  });

  // Touch / click fallback: tap a card to select, tap a zone to place
  el.addEventListener("click", () => {
    if (state.submitted || el.classList.contains("eliminated")) return;
    if (selectedCardId === el.dataset.cid) {
      selectedCardId = null;
      el.style.outline = "";
    } else {
      clearSelection();
      selectedCardId = el.dataset.cid;
      el.style.outline = "3px solid #ffd93b";
      toast("Card selected — tap a drop zone", "");
    }
  });
}

let selectedCardId = null;
function clearSelection() {
  $$(".answer-card").forEach((c) => (c.style.outline = ""));
}

function attachDropZoneEvents(zone) {
  zone.addEventListener("dragenter", (e) => {
    e.preventDefault();
    if (!state.submitted) zone.classList.add("drag-over");
  });

  zone.addEventListener("dragover", (e) => {
    e.preventDefault();            // required to allow a drop
    e.dataTransfer.dropEffect = "move";
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("drag-over");
  });

  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("drag-over");
    const cid = e.dataTransfer.getData("text/plain") || draggedCardId;
    if (cid) placeCard(cid, zone.dataset.qid);
  });

  // Tap-to-place fallback for touch devices
  zone.addEventListener("click", () => {
    if (state.submitted) return;
    if (selectedCardId) {
      placeCard(selectedCardId, zone.dataset.qid);
      selectedCardId = null;
      clearSelection();
    }
  });
}

function attachBankEvents(bank) {
  // Allow dropping a card back into the bank to un-assign it
  bank.addEventListener("dragover", (e) => e.preventDefault());
  bank.addEventListener("drop", (e) => {
    e.preventDefault();
    const cid = e.dataTransfer.getData("text/plain") || draggedCardId;
    if (cid) returnCardToBank(cid);
  });
}

/* ---------------------------------------------------------
   11. PLACEMENT LOGIC
   --------------------------------------------------------- */
function placeCard(cardId, qid) {
  if (state.submitted) return;

  // Remove this card from any zone it currently occupies
  state.rounds.forEach((r) => { if (r.placedCardId === cardId) r.placedCardId = null; });

  const target = state.rounds.find((r) => r.id === qid);
  if (!target) return;

  // If the target zone already holds a card, that card goes back to bank
  target.placedCardId = cardId;

  renderPlacements();
  updateHUD();
  sfx.click();
}

function returnCardToBank(cardId) {
  if (state.submitted) return;
  state.rounds.forEach((r) => { if (r.placedCardId === cardId) r.placedCardId = null; });
  renderPlacements();
  updateHUD();
}

function renderPlacements() {
  // Update every zone's content based on state
  $$(".drop-zone").forEach((zone) => {
    const r = state.rounds.find((x) => x.id === zone.dataset.qid);
    zone.innerHTML = "";
    zone.classList.remove("filled", "correct", "wrong");
    if (r && r.placedCardId) {
      const card = state.answerCards.find((c) => c.id === r.placedCardId);
      const cardEl = buildCardEl(card);
      zone.appendChild(cardEl);
      zone.classList.add("filled");
    } else {
      zone.textContent = "Drop answer here";
    }
  });
  renderAnswerBank();
}

/* ---------------------------------------------------------
   12. TIMER  (setInterval event)
   --------------------------------------------------------- */
function startTimer() {
  clearInterval(state.timerId);
  const timerItem = $(".timer-item");
  state.timerId = setInterval(() => {
    state.timeLeft--;
    $("#hud-time").textContent = state.timeLeft;

    timerItem.classList.toggle("timer-warning", state.timeLeft <= 15 && state.timeLeft > 7);
    timerItem.classList.toggle("timer-danger", state.timeLeft <= 7);
    if (state.timeLeft <= 5 && state.timeLeft > 0) sfx.tick();

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      timerItem.classList.remove("timer-warning", "timer-danger");
      toast("⏰ Time's up! Auto-submitting…", "bad");
      submitAnswers(true);
    }
  }, 1000);
}

/* ---------------------------------------------------------
   13. HINT / LIFELINE SYSTEM
   --------------------------------------------------------- */
function useHint() {
  if (state.hintsLeft <= 0 || state.submitted) return;

  // Find an unsolved question (no card, or wrong card placed)
  const unsolved = state.rounds.filter((r) => {
    if (!r.placedCardId) return true;
    const card = state.answerCards.find((c) => c.id === r.placedCardId);
    return card.correctFor !== r.id;
  });
  if (unsolved.length === 0) { toast("Everything looks placed already!", ""); return; }

  state.hintsLeft--;
  const target = unsolved[Math.floor(Math.random() * unsolved.length)];

  // Rotate hint style: 0 = clue, 1 = highlight zone, 2 = eliminate a decoy
  const mode = state.hintsLeft % 3;

  if (mode === 0) {
    showHintBanner(`💡 Clue for "${target.q}" → ${target.hint}`);
  } else if (mode === 1) {
    const zone = $(`.drop-zone[data-qid="${target.id}"]`);
    if (zone) {
      zone.classList.add("hint-target");
      setTimeout(() => zone.classList.remove("hint-target"), 3000);
    }
    showHintBanner(`💡 Highlighted the question that still needs the answer: "${target.q}"`);
  } else {
    // Eliminate one decoy card that is not correct for any current question
    const decoy = state.answerCards.find((c) => c.correctFor === null && !c.eliminated);
    if (decoy) {
      decoy.eliminated = true;
      renderPlacements();
      showHintBanner(`💡 Removed a wrong answer card: "${decoy.text}"`);
    } else {
      showHintBanner(`💡 Clue for "${target.q}" → ${target.hint}`);
    }
  }

  sfx.click();
  updateHUD();
}

function showHintBanner(text) {
  const b = $("#hint-banner");
  b.textContent = text;
  b.classList.remove("hidden");
}

/* ---------------------------------------------------------
   14. SUBMIT / SCORING
   --------------------------------------------------------- */
function submitAnswers(auto = false) {
  if (state.submitted) return;
  state.submitted = true;
  clearInterval(state.timerId);
  $(".timer-item").classList.remove("timer-warning", "timer-danger");

  let correctCount = 0;
  const review = [];

  state.rounds.forEach((r) => {
    const zone = $(`.drop-zone[data-qid="${r.id}"]`);
    const card = r.placedCardId ? state.answerCards.find((c) => c.id === r.placedCardId) : null;
    const isCorrect = card && card.correctFor === r.id;

    if (isCorrect) {
      correctCount++;
      state.score += POINTS_CORRECT;
      zone.classList.add("correct");
    } else if (zone) {
      zone.classList.add("wrong");
    }

    review.push({ q: r.q, correct: r.a, given: card ? card.text : "(blank)", isCorrect });
  });

  // Bonus: all correct AND time remaining
  const allCorrect = correctCount === state.rounds.length;
  if (allCorrect && state.timeLeft > 0) {
    state.score += BONUS_ALL_CORRECT;
    toast(`🎉 Perfect! +${BONUS_ALL_CORRECT} bonus points!`, "good");
    sfx.win();
  } else if (allCorrect) {
    sfx.win();
  } else {
    sfx.wrong();
  }

  // Lock cards
  $$(".answer-card").forEach((c) => (c.draggable = false));
  $("#submit-btn").disabled = true;
  $("#hint-btn").disabled = true;

  updateHUD();
  setTimeout(() => showResults(correctCount, review), auto ? 400 : 900);
}

/* ---------------------------------------------------------
   15. RESULTS SCREEN
   --------------------------------------------------------- */
function showResults(correctCount, review) {
  const total = state.rounds.length;
  const accuracy = total ? Math.round((correctCount / total) * 100) : 0;
  const stars = accuracy === 100 ? 3 : accuracy >= 60 ? 2 : accuracy >= 30 ? 1 : 0;

  let title, message, emoji;
  if (stars === 3) { title = "Excellent!"; message = "Flawless victory — every answer correct!"; emoji = "🏆"; }
  else if (stars === 2) { title = "Great Job!"; message = "Nicely done. A little more for a perfect run!"; emoji = "🎉"; }
  else if (stars === 1) { title = "Good Effort!"; message = "Getting there — keep practicing!"; emoji = "👍"; }
  else { title = "Keep Practicing!"; message = "Don't give up — try again and improve!"; emoji = "💪"; }

  $("#result-emoji").textContent = emoji;
  $("#result-title").textContent = title;
  $("#result-message").textContent = message;
  $("#rs-score").textContent = state.score;
  $("#rs-accuracy").textContent = accuracy + "%";
  $("#rs-time").textContent = state.timeLeft + "s";
  $("#rs-correct").textContent = `${correctCount} / ${total}`;

  // Stars display
  let starHtml = "";
  for (let i = 0; i < 3; i++) starHtml += i < stars ? "★" : '<span class="dim">★</span>';
  $("#result-stars").innerHTML = starHtml;

  // Review list
  const rb = $("#review-block");
  rb.innerHTML = "";
  review.forEach((item) => {
    const div = document.createElement("div");
    div.className = "review-item" + (item.isCorrect ? "" : " miss");
    div.innerHTML = `${item.isCorrect ? "✅" : "❌"} <b>${item.q}</b><br>` +
      `Correct: <span class="ans">${item.correct}</span>` +
      (item.isCorrect ? "" : ` · You: <span class="ans">${item.given}</span>`);
    rb.appendChild(div);
  });

  // Next level button visibility
  const isLastLevel = state.levelIndex >= LEVELS.length - 1;
  $("#next-btn").classList.toggle("hidden", isLastLevel);
  if (isLastLevel) $("#result-title").textContent = title + " · All Levels Cleared!";

  // Persist progress to Local Storage
  saveProgress(stars, correctCount === total);

  showScreen("result");
}

function saveProgress(stars, levelCleared) {
  const save = loadSave();
  save.highScore = Math.max(save.highScore || 0, state.score);
  if (levelCleared) {
    save.levelsCompleted = Math.max(save.levelsCompleted || 0, state.levelIndex + 1);
    const timeUsed = LEVELS[state.levelIndex].time - state.timeLeft;
    if (save.bestTime == null || timeUsed < save.bestTime) save.bestTime = timeUsed;
  }
  save.playerName = state.playerName;
  persistSave(save);
}

/* ---------------------------------------------------------
   16. RESET (no page reload)
   --------------------------------------------------------- */
function resetRound() {
  if (state.submitted) return;
  state.rounds.forEach((r) => (r.placedCardId = null));
  state.answerCards.forEach((c) => (c.eliminated = false));
  $("#hint-banner").classList.add("hidden");
  renderPlacements();
  updateHUD();
  toast("Round reset — cards returned.", "");
  sfx.click();
}

function resetAllData() {
  if (!confirm("Clear high score, completed levels and best time?")) return;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  refreshHomeStats();
  $("#player-name").value = "";
  toast("Saved data cleared.", "bad");
}

/* ---------------------------------------------------------
   17. WIRE UP EVENT LISTENERS  (click, keypress, etc.)
   --------------------------------------------------------- */
function bindEvents() {
  attachBankEvents($("#answers-bank"));

  $("#start-btn").addEventListener("click", () => { sfx.click(); startGame(); });
  $("#instructions-btn").addEventListener("click", () => { sfx.click(); showScreen("instructions"); });
  $("#instructions-back-btn").addEventListener("click", () => { sfx.click(); showScreen("home"); });
  $("#reset-all-btn").addEventListener("click", resetAllData);

  $("#hint-btn").addEventListener("click", useHint);
  $("#submit-btn").addEventListener("click", () => submitAnswers(false));
  $("#reset-round-btn").addEventListener("click", resetRound);
  $("#quit-btn").addEventListener("click", () => {
    clearInterval(state.timerId);
    sfx.click();
    showScreen("home");
    refreshHomeStats();
  });

  // Result screen buttons
  $("#replay-btn").addEventListener("click", () => { sfx.click(); loadLevel(); showScreen("game"); });
  $("#next-btn").addEventListener("click", () => {
    sfx.click();
    if (state.levelIndex < LEVELS.length - 1) { state.levelIndex++; loadLevel(); showScreen("game"); }
  });
  $("#home-btn").addEventListener("click", () => { sfx.click(); showScreen("home"); refreshHomeStats(); });

  // Keyboard events (keypress / keydown)
  document.addEventListener("keydown", (e) => {
    if (!screens.game.classList.contains("active")) {
      if (e.key === "Escape") showScreen("home");
      return;
    }
    if (e.key === "h" || e.key === "H") useHint();
    else if (e.key === "Enter") submitAnswers(false);
    else if (e.key === "Escape") { clearInterval(state.timerId); showScreen("home"); }
    else if (e.key === "r" || e.key === "R") resetRound();
  });

  // Submit name with Enter on home
  $("#player-name").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.stopPropagation(); startGame(); }
  });
}

/* ---------------------------------------------------------
   18. INIT
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  refreshHomeStats();
});
