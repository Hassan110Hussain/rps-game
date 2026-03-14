let userScore = 0;
let compScore = 0;
let round = 1;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector('#msg')
const userSP = document.querySelector('#user-score')
const compSP = document.querySelector('#comp-score')
const resetBtn = document.querySelector('#reset-btn')
const roundDisplay = document.querySelector('#round')
const winSound = document.querySelector('#win-sound')
const loseSound = document.querySelector('#lose-sound')

const genCompChoice = () => {
    const options = ['rock', 'paper','scissors'];
    const randNum = Math.floor(Math.random() * 3);
    return options[randNum];
};

const drawGame = () => {
    msg.innerText = 'Game is drawn'
    msg.style.backgroundColor = 'blue';
    round++;
    roundDisplay.innerText = round;
}; 

const showWinner = (userWin, compChoice, userChoice) => {
    if(userWin) {
        userScore++;
        userSP.innerText=userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'green';
        playSound(winSound);
    } else {
        compScore++;
        compSP.innerText=compScore;
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = 'red';
        playSound(loseSound);
    }
    highlightCompChoice(compChoice);
    round++;
    roundDisplay.innerText = round;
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
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);

    });
});


const playSound = (audio) => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
};

const highlightCompChoice = (compChoice) => {
    const compElement = document.querySelector(`#${compChoice}`);
    compElement.style.animation = 'none';
    setTimeout(() => {
        compElement.style.animation = 'highlight 0.6s ease-out';
    }, 10);
};

const resetGame = () => {
    userScore = 0;
    compScore = 0;
    round = 1;
    userSP.innerText = '0';
    compSP.innerText = '0';
    roundDisplay.innerText = '1';
    msg.innerText = 'Play your move';
    msg.style.backgroundColor = '#081b31';
};

resetBtn.addEventListener('click', resetGame);

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if(key === 'r') playGame('rock');
    if(key === 'p') playGame('paper');
    if(key === 's') playGame('scissors');
});
