let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg')
const userscorePara = document.querySelector('#user-score');
const compscorePara = document.querySelector('#comp-score');
const drawGame = () => {
    console.log("Draw Game")
    msg.innerText = "Draw Game"
    msg.style.backgroundColor = "yellow"
    msg.style.color = "black";
}
const showWinner = (userWin) => {
    if (userWin) {
        userScore ++;
        userscorePara.innerText = userScore;

        console.log("User Win")
        msg.innerText = "You Win"
        msg.style.backgroundColor = "green"
        msg.style.color = "white";
    } else {
        console.log("Computer Win")
        compScore ++;
        compscorePara.innerText = compScore;
        msg.innerText = "You lose"
        msg.style.backgroundColor = "red"
        msg.style.color = "white"
    }
}


const playGame = (userChoice) => {
    console.log("user choice =", userChoice)
    const compChoice = genComputerChoice();
    console.log("computer choice =", compChoice)
    if (userChoice === compChoice) {
        //Draw Game
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice == "rock") {
            userWin = compChoice === "paper" ? false : true;

        }
        else if (userChoice == "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin)
    }

}
const genComputerChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];

}

choices.forEach((choice) => {

    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })

}); 