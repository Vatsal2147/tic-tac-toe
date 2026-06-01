let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#btn2");
let msg = document.querySelector("#msg");
let msgContainer =  document.querySelector(".msg-container");
let hide = document.querySelector(".hide");
let count = 0;

let turnO = true;
const winningCombos = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];


boxes.forEach((banana) => {
    banana.onclick = () => {
        count++;
        if(turnO==true){
            banana.innerText = "O";
            turnO = false;
        }
        else{
            banana.innerText = "X";
            turnO= true;
        }
        banana.disabled = true;
        checkWinner();
        if(count==9){
                msgContainer.classList.remove("hide");
                resetGame();
            }



    };
});

resetBtn.onclick = () => {
    resetGame();
    msgContainer.classList.add("hide");
}
const showWinner = (winner)=> {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
}

const resetGame = () => {
    turnO = true;
    boxes.forEach((buttons) => {
        buttons.disabled = false;
    })
    boxes.forEach((buttons) =>{
        buttons.innerText = "";
    })
}

const checkWinner = () => {
    for(let pattern of winningCombos){
        if(boxes[pattern[0]].innerText=="O"&& boxes[pattern[1]].innerText=="O"&& boxes[pattern[2]].innerText=="O"){
            
            showWinner("O");
            boxes.forEach((banana) => {
                banana.disabled = true;
            })
        }
        else if(boxes[pattern[0]].innerText=="X"&& boxes[pattern[1]].innerText=="X"&& boxes[pattern[2]].innerText=="X"){
            showWinner("X");
             boxes.forEach((banana) => {
                banana.disabled = true;
            })
        }
    }
}
