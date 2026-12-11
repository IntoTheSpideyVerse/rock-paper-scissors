let user = 0;
let computer = 0;

const choices = document.querySelectorAll(".choice");
const para = document.querySelector("#msg");

const userScore = document.querySelector("#user")
const computerScore = document.querySelector("#computer")
const resetButton = document.querySelector("#reset");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id"); 
        playGame(userChoice);
    });
});

const genCompChoice = ()=>{
    const options = ["Rock", "Paper", "Scissors"];
    const randIdx = Math.floor(Math.random()*3)
    return options[randIdx];
}

const playGame = (userChoice)=>{
    const compChoice = genCompChoice();
    console.log(compChoice)
    let userWin = true;
    if(userChoice==compChoice){
        // Game is draw
        drawGame();
        return;
    }
    else{
        if(userChoice=="Rock"){
            if(compChoice=="Paper"){
                userWin = false;
            } else userWin = true;
        } else if(userChoice=="Paper"){
            if(compChoice=="Rock"){
                userWin = true;
            } else userWin = false;
        } else{
            // userChoice = "scissors"
            if(compChoice=="Rock"){
                userWin = false;
            } else userWin = true;
        }
    }
    showWinner(userWin,userChoice,compChoice);
}

const showWinner=(userWin,userChoice,compChoice)=>{
    para.style.color = ""; 
    if(userWin == true){
        user++;
        userScore.innerText = user;
        para.innerText = `You Wins🏅!! ${userChoice} beats ${compChoice}`
        para.style.backgroundColor = "green";
    } 
    else{
        computer++;
        computerScore.innerText = computer;
        para.innerText = `Computer Wins🏅!! ${userChoice} beats ${compChoice}`
        para.style.backgroundColor = "red";
    }
    console.log(user,computer)
}

const drawGame =()=>{
    para.innerText = "Game was a Tie 🤝"
    para.style.backgroundColor = "yellow";
    para.style.color = "black";
}

resetButton.addEventListener("click", () => {
    user = 0;
    computer = 0;
    userScore.innerText = user;
    computerScore.innerText = computer;
    para.innerText = "Play your move";
    para.style.backgroundColor = "#89023e";
    para.style.color = "#fff4f8";
});