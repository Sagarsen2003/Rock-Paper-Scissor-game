<div align="center">

<img src="./logo.png" alt="Rock Paper Scissors Logo" width="88" />

# Rock 🪨 Paper 📃 Scissors ✂️ Game

**Interactive Browser-Based Rock-Paper-Scissors Arcade Game with Live Score Tracking, Instant Round Resolution, and Responsive Retro UI**

Built with vanilla **HTML5**, **CSS3**, and **JavaScript** — featuring one-click move controls, uniform random computer opponent logic, instant outcome banners, tie & round counters, and zero-reload state resets.

### [Live Demo — Play Rock Paper Scissors](https://sagarsen2003.github.io/Rock-Paper-Scissor-game/)

[![Live Site](https://img.shields.io/badge/LIVE_DEMO-Rock_Paper_Scissors-10B981?style=for-the-badge&logo=githubpages&logoColor=white)](https://sagarsen2003.github.io/Rock-Paper-Scissor-game/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Developed by **[Sagar Sengupta](https://github.com/Sagarsen2003)**

</div>

---

## Demo

### Live Working Site & Gameplay Walkthrough

> **Live Website:** https://sagarsen2003.github.io/Rock-Paper-Scissor-game/  
> Live capture of playing consecutive rounds (**Rock**, **Paper**, **Scissors**), updating **Player Score**, **Computer Score**, **Rounds Played**, and **Ties** in place without reloading the page, followed by a clean **Reset Game** action.

<div align="center">
  <img src="./docs/demo/gameplay-demo.gif" alt="Rock Paper Scissors Gameplay Walkthrough Demo" width="100%" />
</div>

### Visual Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Initial Game State</strong><br />
      <img src="./docs/screenshots/01-initial-state.png" alt="Initial state before first round" />
    </td>
    <td width="50%" align="center">
      <strong>Player Wins Round</strong><br />
      <img src="./docs/screenshots/02-player-wins.png" alt="Player wins round screen" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Computer Wins Round</strong><br />
      <img src="./docs/screenshots/03-computer-wins.png" alt="Computer wins round screen" />
    </td>
    <td width="50%" align="center">
      <strong>Game Tied Round</strong><br />
      <img src="./docs/screenshots/04-game-tied.png" alt="Tied round screen" />
    </td>
  </tr>
</table>

<details>
<summary><strong>View Mobile Responsive Layout (390×844)</strong></summary>
<br />
<div align="center">
  <img src="./docs/screenshots/05-mobile-responsive.png" alt="Mobile responsive view of Rock Paper Scissors game" width="340" />
</div>
</details>

---

## How It Works

The game runs entirely client-side inside the browser with in-memory state (`playerScore`, `computerScore`, `tieScore`, and `roundCount`) in [`index.js`](./index.js). Clicking any move button calls `playRound(choice)` directly without navigating or reloading the page.

### Step-by-Step Working

1. **Player Input (`playRound(choice)`)**
   - Clicking **🪨 Rock**, **📃 Paper**, or **✂️ Scissors** invokes `playRound('rock' | 'paper' | 'scissors')`.
   - If `playRound()` is called directly without an argument (for example, from the browser console), it falls back to `window.prompt(...)`, trims/lowercases the input, and exits cleanly if the user cancels or enters an invalid move—without modifying any score.
2. **Computer Move Selection (`getComputerChoice()`)**
   - Selects uniformly at random across the three keys in `MOVES` (`["rock", "paper", "scissors"]`) using `Math.floor(Math.random() * MOVE_KEYS.length)`, giving each move an equal 1/3 probability.
3. **Rule Lookup & Winner Evaluation (`determineWinner(playerChoice, computerChoice)`)**
   - Uses the declarative `MOVES` lookup table (`rock.beats -> scissors`, `paper.beats -> rock`, `scissors.beats -> paper`):

   | Player Move | Computer Move | Condition Checked | Result |
   | :--- | :--- | :--- | :--- |
   | Same as Computer | Same as Player | `playerChoice === computerChoice` | **Game Tied 🎌** (`tieScore++`) |
   | Rock / Paper / Scissors | Scissors / Rock / Paper | `MOVES[playerChoice].beats === computerChoice` | **Player Wins 🚩** (`playerScore++`) |
   | Rock / Paper / Scissors | Paper / Scissors / Rock | All remaining pairs | **Computer Wins 🚩** (`computerScore++`) |

4. **Arena & Scoreboard Rendering (`animateMove`, `updateActiveButton`, `renderScores`)**
   - Updates the `#computer` and `#player` hand `<img>` elements (`rock-and-roll.png`, `hand-paper.png`, `scissors.png`) and their `#computerChoiceLabel` / `#playerChoiceLabel` badges.
   - Plays a brief CSS scale animation (`.pop`) and highlights the active player move button (`.active`).
   - Updates `#decision` with outcome styling (`.win`, `.lose`, `.tie`) and updates `#computerScore`, `#playerScore`, `#roundCount`, and `#tieScore` in `#score`.
5. **State Reset (`resetGame()`)**
   - Resets all four counters (`playerScore`, `computerScore`, `tieScore`, `roundCount`) back to `0`.
   - Restores default hand images (`DEFAULT_IMAGE` = `./hand-paper.png`), resets both labels to `Ready`, clears button highlights, and restores the prompt banner (`Choose Rock, Paper, or Scissors to start!`).

### Logic Flow

```mermaid
flowchart TD
    A["Player clicks Rock / Paper / Scissors"] --> B["playRound(choice) validates move via MOVES"]
    B --> C["getComputerChoice() picks uniform random move"]
    C --> D["Update #computer & #player images + labels"]
    D --> E{"determineWinner(player, computer)"}
    E -- "Equal" --> F["tieScore++ & Show 'Game Tied 🎌'"]
    E -- "MOVES[player].beats === computer" --> G["playerScore++ & Show 'Player Wins 🚩'"]
    E -- "Otherwise" --> H["computerScore++ & Show 'Computer Wins 🚩'"]
    F --> I["roundCount++ & renderScores()"]
    G --> I
    H --> I
    J["Player clicks Reset Game"] --> K["resetGame() zeroes counters & restores defaults"]
```

---

## Key Features

- **One-Click Arcade Controls**: Dedicated **Rock**, **Paper**, and **Scissors** buttons plus **Reset Game** (`<button type="button">`) with zero page reloads.
- **Fair Random AI**: Uniform 1/3 probability distribution for Computer moves via `getComputerChoice()`.
- **Visual Arena & Move Badges**: Side-by-side Computer and Player cards displaying hand artwork and explicit move labels (`Ready`, `Rock`, `Paper`, `Scissors`).
- **Live Score & Round Telemetry**: Tracks **Computer Score**, **Player Score**, **Rounds Played**, and **Ties** in an accessible `aria-live="polite"` scoreboard.
- **Retro Visual Design & Mobile Responsiveness**: Styled with the `Jersey 15` Google Font, teal-to-amber radial gradient backdrop, bold arcade button shadows, and a responsive layout tested at both desktop (`960×740`) and smartphone (`390×844`) viewports.

---

## Project Structure

```text
Rock-Paper-Scissor-game/
├── .github/
│   └── workflows/
│       └── deploy.yml                 # GitHub Pages CI/CD deploy workflow
├── docs/
│   ├── demo/
│   │   └── gameplay-demo.gif          # Animated multi-round & reset walkthrough
│   └── screenshots/
│       ├── 01-initial-state.png       # Initial game screen before first move
│       ├── 02-player-wins.png         # Round win state and scoreboard update
│       ├── 03-computer-wins.png       # Computer win state
│       ├── 04-game-tied.png           # Tied round state
│       └── 05-mobile-responsive.png   # Mobile viewport capture (390×844)
├── favicon.ico                        # Browser tab icon (32×32 ICO)
├── favicon-32x32.png                  # Browser tab icon (32×32 PNG)
├── logo.png                           # Custom arcade emblem & Apple touch icon
├── hand-paper.png                     # Hand icon for Paper & default ready state
├── rock-and-roll.png                  # Hand icon for Rock
├── scissors.png                       # Hand icon for Scissors
├── index.html                         # Game markup, favicon links, arena & scoreboard
├── style.css                          # Radial theme, arcade buttons, animations & media queries
├── index.js                           # Game rules, round handler, DOM updates & reset logic
└── README.md                          # Project documentation, demo & working guide
```

---

## Getting Started

### Prerequisites

- Any modern web browser (Chrome, Edge, Firefox, or Safari)

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Sagarsen2003/Rock-Paper-Scissor-game.git
cd Rock-Paper-Scissor-game

# 2. Option A: Open index.html directly in your browser
#    (or Option B: Serve over HTTP locally)
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or simply double-click `index.html`).

---

## Author

**Sagar Sengupta**
- GitHub: [@Sagarsen2003](https://github.com/Sagarsen2003)
- Live App: [sagarsen2003.github.io/Rock-Paper-Scissor-game](https://sagarsen2003.github.io/Rock-Paper-Scissor-game/)

*Built with vanilla HTML5, CSS3, and JavaScript.*
