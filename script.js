let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    return computerChoice;
}

function getHumanChoice() {
    let humanChoice = prompt("Enter rock, paper, or scissors:");
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !== "scissors") {
        alert("Invalid choice, please try again.");
        return getHumanChoice();
    }
    return humanChoice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return "It's a tie!";
    }
    else if((humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "scissors" && computerChoice == "paper")) {
        humanScore = humanScore + 1;
        return "You win! " + humanChoice + " beats " + computerChoice + ".";
    }
    else {
        computerScore = computerScore + 1;
        return "You lose! " + computerChoice + " beats " + humanChoice + ".";
    }
}

for(let i = 0; i < 5; i++)
{
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    let result = playRound(humanChoice, computerChoice);
    alert(result + "\nScore - You: " + humanScore + " Computer: " + computerScore);
}
if(humanScore > computerScore) {
    alert("You won " + humanScore + " to " + computerScore + "!");
}
else if(computerScore > humanScore) {
    alert("You lost " + computerScore + " to " + humanScore + ".");
}
else {
    alert("You tied with a score of" + humanScore + "!");
}