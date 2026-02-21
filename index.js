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
    return "tie";
  } else if (userSelection === "rock" && computerSelection === "scissors") {
    return "user";
  } else if (userSelection === "rock" && computerSelection === "paper") {
    return "user";
  } else if (userSelection === "paper" && computerSelection === "scissors") {
    return "computer";
  } else if (userSelection === "paper" && computerSelection === "rock") {
    return "computer";
  } else if (userSelection === "scissors" && computerSelection === "rock") {
    return "computer";
  } else if (userSelection === "scissors" && computerSelection === "paper") {
    return "user";
  }
}

function playGame() {
  let userScore = 0;
  let computerScore = 0;

  for (let i = 0; i < 5; i++) {
    let userSelection = getUserChoice();
    let computerSelection = getComputerChoice();

    console.log(`Round ${i + 1}`);

    let result = playRound(userSelection, computerSelection);

    if (result === "user") {
      userScore++;
    } else if (result === "computer") {
      computerScore++;
    }

    console.log(
      `Current Score: You - ${userScore} Opponent - ${computerScore}`,
    );
  }

  console.log(`Final Score: User: ${userScore} Opponent: ${computerScore} `);

  if (userScore > computerScore) {
    console.log("You won!");
  } else {
    console.log("You lost!");
  }
}

playGame();
