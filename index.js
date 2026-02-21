function getComputerChoice() {
  let computerChoice = undefined;
  let randomNumber = Math.floor(Math.random() * 3) + 1;

  if (randomNumber === 1) {
    computerChoice = "rock";
  } else if (randomNumber === 2) {
    computerChoice = "paper";
  } else if (randomNumber === 3) {
    computerChoice = "scissors";
  }

  return computerChoice;
}

function getUserChoice() {
  let userChoice = prompt("Enter rock, paper or scissors:");

  return userChoice;
}

function playRound(userSelection, computerSelection) {
  userSelection = userSelection.toLowerCase();

  console.log(`User: ${userSelection} Opponent: ${computerSelection}`);
  if (userSelection === computerSelection) {
    console.log("Its a tie!");
  } else if (userSelection === "rock" && computerSelection === "scissors") {
    console.log("You won!");
    userScore++;
  } else if (userSelection === "rock" && computerSelection === "paper") {
    console.log("You won!");
    userScore++;
  } else if (userSelection === "paper" && computerSelection === "scissors") {
    console.log("You lost!");
    computerScore++;
  } else if (userSelection === "paper" && computerSelection === "rock") {
    console.log("You lost!");
    computerScore++;
  } else if (userSelection === "scissors" && computerSelection === "rock") {
    console.log("You lost!");
    computerScore++;
  } else if (userSelection === "scissors" && computerSelection === "paper") {
    console.log("You won!");
    userScore++;
  }

  console.log(`Current Score: You - ${userScore} Opponent - ${computerScore}`);
}

let userScore = 0;
let computerScore = 0;

let userSelection = getUserChoice();
let computerSelection = getComputerChoice();

playRound(userSelection, computerSelection);
