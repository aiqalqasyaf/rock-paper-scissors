function getComputerChoice() {
  let computerChoice = undefined;
  let randomNumber = Math.floor(Math.random() * 3) + 1;

  if (randomNumber === 1) {
    choice = "rock";
  } else if (randomNumber === 2) {
    choice = "paper";
  } else if (randomNumber === 3) {
    choice = "scissors";
  }

  return computerChoice;
}

function getUserChoice() {
  let userChoice = prompt("Enter rock, paper or scissors:");

  return userChoice;
}

let userSelection = getUserChoice();

console.log(userSelection);
