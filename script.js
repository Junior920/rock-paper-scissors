console.log("HELLO, WORLD!");




function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  
  
  function getComputerChoice() {
    const randomNum = Math.floor(Math.random() * 3) +1;
    if (randomNum === 1) {
      return "rock";
    } else if (randomNum === 2) {
      return "paper";
    } else {
      return "scissors";
    }
  }


  function getHumanChoice() {
    const userInput = prompt("Choose your choice; rock, paper, or scissors:");
    return userInput.toLowerCase();
  }



  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("It's a tie! Computer also chose the same.");
      console.log(`Score → Human: ${humanScore}, Computer: ${computerScore}`);
      return;
    } 

    if (humanChoice === "rock" && computerChoice === "scissors") {
      humanScore++;
      console.log("You win! Computer chose scissors and rock beats scissors.");
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      humanScore++;
      console.log("You win! Computer chose rock and paper beats rock.");
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      humanScore++;
      console.log("You win! Computer chose paper and scissors beats paper.");
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      computerScore++;
      console.log("You lose! Computer chose paper and paper beats rock.");
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      computerScore++;
      console.log("You lose! Computer chose scissors and scissors beats   paper.");
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      computerScore++;
      console.log("You lose! Computer chose rock and rock beats scissors.");
    } else {
      console.log("Invalid choice! Please choose rock, paper, or scissors.");
    } 
    console.log(`Score → Human: ${humanScore}, Computer: ${computerScore}`);

  }

  // Play 5 rounds
  for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  // Final result
  console.log("Game Over!");
  if (humanScore > computerScore) {
    console.log("Congratulations! You are the overall winner!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game! Better luck next time.");
  } else {
    console.log("It's a tie overall!");
  }

}

playGame();
