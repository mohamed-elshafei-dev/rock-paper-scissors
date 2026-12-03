"use strict";

function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3) + 1;

  if (choice === 1) return "rock";
  else if (choice === 2) return "paper";
  else return "scissors";
}

function getHumanChoice() {
  let choice = prompt("Enter your choice: rock, paper, or scissors");

  choice = choice?.toLowerCase();

  return choice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanSelection, computerSelection) {
  if (humanSelection === computerSelection) {
    console.log("It's a tie!");
  } else if (humanSelection === "rock") {
    if (computerSelection === "scissors") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}`);
    } else {
      ++computerScore;
      console.log(`You lose! ${computerSelection} beats ${humanSelection}`);
    }
  } else if (humanSelection === "scissors") {
    if (computerSelection === "paper") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}`);
    } else {
      ++computerScore;
      console.log(`You lose! ${computerSelection} beats ${humanSelection}`);
    }
  } else if (humanSelection === "paper") {
    if (computerSelection === "rock") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}`);
    } else {
      ++computerScore;
      console.log(`You lose! ${computerSelection} beats ${humanSelection}`);
    }
  } else {
    console.log("Invalid choice! Please enter rock, paper, or scissors.");
  }
}

function playGame() {
  let roundsPlayed = 0;

  while (roundsPlayed < 5) {
    const human = getHumanChoice();
    const computer = getComputerChoice();

    if (human === computer) {
      playRound(human, computer);
      console.log("Tie! Play this round again.");
    } else {
      playRound(human, computer);
      roundsPlayed++;
    }
  }

  console.log(`Final score — Human: ${humanScore}, Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("You won the game!");
  } else if (computerScore > humanScore) {
    console.log("The computer won the game!");
  } else {
    console.log("The game is a tie!");
  }
}

playGame();
