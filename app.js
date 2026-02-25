let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector('#msg')
const userSP = document.querySelector('#user-score')
const compSP = document.querySelector('#comp-score')

const genCompChoice = () => {
    const options = ['rock', 'paper','scissors'];
    const randNum = Math.floor(Math.random() * 3);
    return options[randNum];
};

const drawGame = () => {
    msg.innerText = 'Game is drawn'
    msg.style.backgroundColor = 'blue';
}; 

const showWinner = (userWin, compChoice, userChoice) => {
    if(userWin) {
        userScore++;
        userSP.innerText=userScore;
        msg.innerText = `You win! My ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor = 'green';
    } else {
        compScore++;
        compSP.innerText=compScore;
        msg.innerText = `You lose! My ${userChoice} beats your ${compChoice}`;
        msg.style.backgroundColor = 'red';
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if(userChoice === compChoice) {
        drawGame();
}  else {
    let userWin = true;
    if(userChoice === 'rock') { 
        userWin = compChoice === 'paper' ? false : true;
    } else if (userChoice === 'paper') {
        userWin = compChoice === 'scissors' ? false : true;
    } else {
        userWin = compChoice === 'rock' ? false : true;
    }
    showWinner(userWin, compChoice, userChoice)
}     
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("Id");
        playGame(userChoice);

    });
});
