let humanScore = 0;
let computerScore = 0;
function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) + 1;
    if (randomNumber == 1) {
        return "Rock";
    } else if (randomNumber == 2) {
        return "Paper";
    } else {
        return "Scissor";
    }
}

function getHumanChoice(){
    const message = "Rock, Paper or Scissors?";
    let choice = prompt(message);
    choice = choice.charAt(0).toUpperCase() + choice.slice(1);
    return choice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        console.log(`${humanChoice} do not beats ${computerChoice}. Tie`)
    } else if (
        (humanChoice == "Rock" && computerChoice == "Paper") ||
        (humanChoice == "Paper" && computerChoice == "Scissor") ||
        (humanChoice == "Scissors" && computerChoice == "Rock")) {
            console.log(`${computerChoice} beats ${humanChoice}. Computer Wins.`)
            computerScore++;
        } else {
            console.log(`${humanChoice} beats ${computerChoice}. Human Wins.`)
            humanScore++;
        }
}

function isComputerWinner() {
    if (computerScore > humanScore) {
        return true;
    } else {
        return false;
    }
}

function playGame () {
    for (let i = 0; i < 5; i++) {
        humanSelection = getHumanChoice();
        computerSelection = getComputerChoice();
        playRound(humanSelection,computerSelection);
    }
    if (computerScore == humanScore) {
        console.log(`\n
            Computer Score: ${computerScore}\n
            Human Score: ${humanScore}\n
            Draws!`);
    } else if (isComputerWinner()){
            console.log(`\n
            Computer Score: ${computerScore}\n
            Human Score: ${humanScore}\n
            Computer Wins!`);
    } else {
            console.log(`\n
            Computer Score: ${computerScore}\n
            Human Score: ${humanScore}\n
            Human Wins!`);
    }

}

playGame();