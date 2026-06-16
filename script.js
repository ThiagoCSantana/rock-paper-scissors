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

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        console.log(`${humanChoice} do not beats ${computerChoice}. Tie`)
    } else if (
        (humanChoice == "Rock" && computerChoice == "Paper") ||
        (humanChoice == "Paper" && computerChoice == "Scissors") ||
        (humanChoice == "Scissors" && computerChoice == "Rock")) {
            console.log(`${computerChoice} beats ${humanChoice}. Computer Wins.`)
            computerScore++;
        } else {
            console.log(`${humanChoice} beats ${computerChoice}. Human Wins.`)
            humanScore++;
        }
}

humanSelection = getHumanChoice();
computerSelection = getComputerChoice();
playRound(humanSelection,computerSelection);