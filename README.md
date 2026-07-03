# 🎮 Quiz Game Show

An interactive, drag-and-drop **Quiz Game Show** web application built with **HTML5, CSS3, and Vanilla JavaScript only** — no frameworks, no libraries. It was created to demonstrate the core principles of **Event-Driven Programming**.

Players drag answer cards into matching question boxes, racing against a countdown timer across three progressively harder levels.

---

## 🚀 How to Run

No build step or server is required.

1. Download / clone the project folder.
2. Double-click **`index.html`** (or open it in any modern browser).

That's it. Everything runs client-side.

> Tip: Chrome, Edge, Firefox and Safari are all supported. The layout is fully responsive for desktop and mobile.

---

## 🕹️ How to Play

1. Enter your **name** on the home screen and press **Start Game**.
2. **Drag** an answer card from the right and **drop** it into the matching question's drop zone on the left.
   - On touch devices you can **tap a card**, then **tap a drop zone** to place it.
3. Rearrange cards freely until you **Submit** — or let the **timer** auto-submit.
4. Use **Hints** (limited per level) when stuck.
5. Earn stars, beat your **high score**, and advance through the levels!

### ⌨️ Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `H` | Use a hint |
| `Enter` | Submit answers |
| `R` | Reset the current round |
| `Esc` | Quit to home |

---

## ✨ Features

- **Home screen** with animated background, player name, start / instructions / reset buttons and saved-stats panel.
- **Drag-and-drop matching** using the native HTML5 Drag & Drop API (+ tap-to-place fallback for touch).
- **Countdown timer** per level (Easy 60s · Medium 45s · Hard 30s) with warning/danger states and auto-submit.
- **Scoring**: +10 per correct answer, +20 bonus for a perfect run before time runs out.
- **Hint / lifeline system**: reveals a clue, highlights a question, or eliminates a wrong card. Disables when exhausted.
- **Level progression**: three levels with more questions, less time and fewer hints each round.
- **Randomized questions** — all Information Technology themed, pulled from 6 IT sub-categories: Programming, Networking, Hardware, Security, Databases, Web.
- **Result screen**: final score, accuracy %, time left, stars, performance message and an answer review.
- **Local Storage**: saves high score, completed levels, player name and best time.
- **Reset functions**: reset a round without reload, and clear all saved data.
- **Sound effects** generated with the Web Audio API (no external files needed).
- **Responsive UI** with gradients, rounded cards, shadows, hover animations and a progress bar.

---

## 🧠 Event-Driven Programming Concepts Demonstrated

| Concept | Where it's used |
|--------|-----------------|
| **DOM manipulation** | Dynamically building questions, cards and results (`renderLevel`, `buildCardEl`) |
| **Event listeners** | `click`, `mouseover`, `mouseout`, `keydown` throughout `bindEvents` |
| **Drag-and-Drop API** | `dragstart`, `dragend`, `dragenter`, `dragover`, `dragleave`, `drop` |
| **Timers** | `setInterval` / `clearInterval` in `startTimer` |
| **Conditionals** | Scoring, hint modes, star ratings |
| **Arrays & objects** | `QUESTION_BANK`, `LEVELS`, `state` |
| **Loops** | Rendering, scoring, star display |
| **Functions** | Modular game flow functions |
| **Randomization** | `shuffle`, `pickRandom` for questions & decoys |
| **Local Storage** | `loadSave`, `persistSave` |
| **Dynamic UI updates** | HUD, progress bar, toasts — all without page reloads |

---

## 📁 Folder Structure

```
QuizGameShow/
│
├── index.html      # Markup for all screens (home, instructions, game, result)
├── style.css       # Modern responsive styling + animations
├── script.js       # Game logic and all event handling
├── assets/
│   ├── images/     # (optional custom images)
│   ├── sounds/     # (optional custom sounds — SFX are generated in-code)
│   └── icons/      # (optional custom icons)
└── README.md
```

> Sound effects are synthesized at runtime with the Web Audio API, so no audio files are required. You can drop your own `.mp3`/`.wav` files into `assets/sounds/` and wire them up in `script.js` if you prefer real recordings.

---

## 🛠️ Technologies

- **HTML5** — semantic structure & Drag & Drop API
- **CSS3** — gradients, fl/grid layout, transitions, keyframe animations, responsive media queries
- **Vanilla JavaScript (ES6+)** — no React, Vue, Angular, Bootstrap, jQuery, or external DnD libraries
- **Inline SVG icons** — a self-hosted SVG sprite is embedded directly in `index.html`, so UI icons work fully offline with no CDN, no extra requests, and no browser tracking-prevention warnings

---

## 📝 Notes

- All game state lives in memory and Local Storage; nothing is sent to a server.
- To customize questions, edit the `QUESTION_BANK` array in `script.js`.
- To tune difficulty, edit the `LEVELS` array (time, question count, hints, decoys).

Enjoy the show! 🎉
