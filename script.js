let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];
    return computerChoice;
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

const buttons = document.querySelectorAll("button");
const results = document.createElement("div");
results.classList.add("results");
const result = document.createElement("h1")
const hScore = document.createElement("p");
const cScore = document.createElement("p");

buttons.forEach(button => {
    button.addEventListener('click', (e) =>{
        e.preventDefault();
        let humanChoice = button.textContent;
        let computerChoice = getComputerChoice();
        result.textContent = playRound(humanChoice, computerChoice);
        if(humanScore == 5){
            alert("You win! Game over");
            humanScore = 0;
            computerScore = 0;
        }
        else if(computerScore == 5){
            alert("You lose! Game over");
            humanScore = 0;
            computerScore = 0;
        }
        hScore.textContent = humanScore;
        cScore.textContent = computerScore;
    });
});



results.appendChild(result);
results.appendChild(hScore);
results.appendChild(cScore);
document.body.appendChild(results);