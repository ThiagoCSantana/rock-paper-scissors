let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) + 1;
    if (randomNumber == 1) {
        return "Rock";
    } else if (randomNumber == 2) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

function getHumanChoice(){
    const message = "Rock, Paper or Scissors?";
    let choice = prompt(message);
    choice = choice.charAt(0).toUpperCase() + choice.slice(1);
    return choice;
}

