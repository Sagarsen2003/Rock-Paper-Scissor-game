
let playerScore = 0;
let computerScore = 0;




let computerChoice = Math.random();
let computerImg = document.getElementById("computer");


if (computerChoice < 0.42) {
    var rock = "./rock-and-roll.png";
    computerImg.setAttribute("src", rock);
    computerChoice = "rock";
}
else if (computerChoice < 0.65) {
    var paper = "./hand-paper.png";
    computerImg.setAttribute("src", paper);
    computerChoice = "paper";
}
else {
    var scissors = "./scissors.png";
    computerImg.setAttribute("src", scissors);
    computerChoice = "scissors";
}

let playerChoice = prompt("What's Your Choice? (rock, paper, scissors)");
let playerImg = document.getElementById("player");

if (playerChoice === "rock") {
    rock = "./rock-and-roll.png";
    playerImg.setAttribute("src", rock);
}
else if (playerChoice === "paper") {
    paper = "./hand-paper.png";
    playerImg.setAttribute("src", paper);
}
else if (playerChoice === "scissors") {
    scissors = "./scissors.png";
    playerImg.setAttribute("src", scissors);
}
else {
    alert("Invalid Choice! Please enter valid choice from the following: rock, paper, scissors");
}

let decisionDiv = document.getElementById("decision");

if (playerChoice === computerChoice) {
    decisionDiv.innerHTML = "Game Tied 🎌";
}
else if ((playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")) {
    decisionDiv.innerHTML = "Player Win 🚩";
    playerScore++;
}
else {
    decisionDiv.innerHTML = "Computer Win 🚩";
    computerScore++;
}
document.getElementById("playerScore").textContent = playerScore;
document.getElementById("computerScore").textContent = computerScore;


function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById("computerScore").textContent = computerScore;
    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("Computer").setAttribute("src", "");
    document.getElementById("player").setAttribute("src", "");
    document.getElementById("decision").textContent = "";
}