console.log("HELLO, WORLD!");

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
console.log(getComputerChoice());

function getHumanChoice() {
  const userInput = prompt("Choose rock, paper, or scissors:");
  return userInput.toLowerCase();
}
console.log(getHumanChoice());