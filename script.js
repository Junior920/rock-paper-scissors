console.log("HELLO, WORLD!");








// function playGame() {
  let playerScore = 0;
  let computerScore = 0;
  let round = 0;


  const rockButton = document.querySelector("#rock");
  const paperButton = document.querySelector("#paper");
  const scissorButton = document.querySelector("#scissor");
  const resultsDiv = document.querySelector("#results")
;


  
  // Get computer's choice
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

  // //Get player's choice
  // function getPlayerChoice() {
  //   const userInput = prompt("Choose your choice; rock, paper, or scissors:");
  //   return userInput.toLowerCase();
  // }


// Play a single round
  function playRound(playerChoice, computerChoice) {
    if (round >= 5) {
      resultsDiv.textContent = "The game is already over. Refresh the page to play again."
      return;
    }

    round++;


    if (playerChoice === computerChoice) {
      resultsDiv.textContent = `Round ${round}: It's a tie! both chose ${playerChoice}.`;
      return;
    } 

    else if (
      (playerChoice === "rock" && computerChoice === "scissors")||
      (playerChoice ==="paper" && computerChoice === "rock")||
      (playerChoice =="scissors" && computerChoice == "paper")
    ) {
      playerScore++;
    }

    else {
      computerScore++;
      resultsDiv.textContent = `Round ${round}: You lose! You chose ${playerChoice}, computer chose ${computerChoice}.`;
    }
     
     resultsDiv.textContent += `\nPlayer: ${playerScore}, Computer: ${computerScore}`; 

    
    if (round === 5) {
      resultsDiv.textContent += "\n\nGame Over!";

      if(playerScore > computerScore) {
        resultsDiv.textContent += "\nCongratulations! You are the overall winner!";
      } else if (computerScore > PlayerScore) {
        resultsDiv.textContent += "\nComputer wins the game! Better luck next time."
      } else {
        resultsDiv.textContent += "\nIt's a tie overall";
      }
    }
  }  
  

  rockButton.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
  });

  paperButton.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
  });

  scissorButton.addEventListener("click", () => {
    playRound("scissors", getComputerChoice());
  });


