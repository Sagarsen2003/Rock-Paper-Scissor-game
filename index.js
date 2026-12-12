const DEFAULT_IMAGE = "./hand-paper.png";

const MOVES = {
  rock: {
    label: "Rock",
    image: "./rock-and-roll.png",
    beats: "scissors",
  },
  paper: {
    label: "Paper",
    image: "./hand-paper.png",
    beats: "rock",
  },
  scissors: {
    label: "Scissors",
    image: "./scissors.png",
    beats: "paper",
  },
};

const MOVE_KEYS = Object.keys(MOVES);

let playerScore = 0;
let computerScore = 0;
let tieScore = 0;
let roundCount = 0;

/**
 * Picks a uniform random move for the computer opponent.
 * @returns {"rock" | "paper" | "scissors"}
 */
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * MOVE_KEYS.length);
  return MOVE_KEYS[randomIndex];
}

/**
 * Evaluates the winner of a single round.
 * @param {"rock" | "paper" | "scissors"} playerChoice
 * @param {"rock" | "paper" | "scissors"} computerChoice
 * @returns {"tie" | "player" | "computer"}
 */
function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "tie";
  }
  if (MOVES[playerChoice].beats === computerChoice) {
    return "player";
  }
  return "computer";
}

/**
 * Triggers a brief scale animation on the updated move image.
 * @param {HTMLElement} imgElement
 */
function animateMove(imgElement) {
  imgElement.classList.remove("pop");
  void imgElement.offsetWidth;
  imgElement.classList.add("pop");
  setTimeout(() => imgElement.classList.remove("pop"), 220);
}

/**
 * Highlights the active player move button.
 * @param {string | null} selectedChoice
 */
function updateActiveButton(selectedChoice) {
  document.querySelectorAll(".choice-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.choice === selectedChoice);
  });
}

/**
 * Updates the scoreboard and round counters in the DOM.
 */
function renderScores() {
  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
  document.getElementById("tieScore").textContent = tieScore;
  document.getElementById("roundCount").textContent = roundCount;
}

/**
 * Plays a single round using the chosen move (or prompts if called with no argument).
 * @param {string} [choice]
 */
function playRound(choice) {
  let rawChoice = choice;
  if (rawChoice === undefined) {
    rawChoice = window.prompt("What's Your Choice? (rock, paper, scissors)");
    if (rawChoice === null) {
      return;
    }
  }

  const playerChoice = String(rawChoice).trim().toLowerCase();
  const playerMove = MOVES[playerChoice];

  if (!playerMove) {
    window.alert(
      "Invalid Choice! Please choose one of: rock, paper, scissors."
    );
    return;
  }

  const computerChoice = getComputerChoice();
  const computerMove = MOVES[computerChoice];

  const computerImg = document.getElementById("computer");
  const playerImg = document.getElementById("player");

  computerImg.setAttribute("src", computerMove.image);
  computerImg.setAttribute("alt", `Computer chose ${computerMove.label}`);
  playerImg.setAttribute("src", playerMove.image);
  playerImg.setAttribute("alt", `Player chose ${playerMove.label}`);

  document.getElementById("computerChoiceLabel").textContent =
    computerMove.label;
  document.getElementById("playerChoiceLabel").textContent = playerMove.label;

  animateMove(computerImg);
  animateMove(playerImg);
  updateActiveButton(playerChoice);

  const decisionDiv = document.getElementById("decision");
  decisionDiv.classList.remove("win", "lose", "tie");

  const outcome = determineWinner(playerChoice, computerChoice);
  roundCount++;

  if (outcome === "tie") {
    tieScore++;
    decisionDiv.textContent = "Game Tied 🎌";
    decisionDiv.classList.add("tie");
  } else if (outcome === "player") {
    playerScore++;
    decisionDiv.textContent = "Player Wins 🚩";
    decisionDiv.classList.add("win");
  } else {
    computerScore++;
    decisionDiv.textContent = "Computer Wins 🚩";
    decisionDiv.classList.add("lose");
  }

  renderScores();
}

/**
 * Resets scores, move images, labels, and round banner back to the initial state.
 */
function resetGame() {
  playerScore = 0;
  computerScore = 0;
  tieScore = 0;
  roundCount = 0;

  renderScores();

  const computerImg = document.getElementById("computer");
  const playerImg = document.getElementById("player");

  computerImg.setAttribute("src", DEFAULT_IMAGE);
  computerImg.setAttribute("alt", "Computer move");
  playerImg.setAttribute("src", DEFAULT_IMAGE);
  playerImg.setAttribute("alt", "Player move");

  document.getElementById("computerChoiceLabel").textContent = "Ready";
  document.getElementById("playerChoiceLabel").textContent = "Ready";

  const decisionDiv = document.getElementById("decision");
  decisionDiv.classList.remove("win", "lose", "tie");
  decisionDiv.textContent = "Choose Rock, Paper, or Scissors to start!";

  updateActiveButton(null);
}