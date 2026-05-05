let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let newBtn = document.querySelector("#new");
let msgContainer = document.querySelector(".win-msg");
let msg = document.querySelector("#msg");

let turnX = true;
let clickCount = 0;

const winPattern = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if (turnX){
            box.innerText="X";
            box.style.color = "green";
            turnX=false;
        }
        else{
            box.innerText="O";
            box.style.color = "red";
            turnX=true;
        }
    box.disabled=true;
    clickCount++;

    checkWinner();
    });
});

checkWinner=()=>{
    for(let pat of winPattern){
        let val1 = boxes[pat[0]].innerText;
        let val2 = boxes[pat[1]].innerText;
        let val3 = boxes[pat[2]].innerText;

        if (val1 != "" && val2 != "" && val3 != ""){
            if (val1===val2 && val2===val3){
                showWinner(val1);
            }
            else if (clickCount===9){
                drawGame();
            }
        }
    }
}

const drawGame = ()=>{
    msg.innerText = "Game draw";
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const disableBoxes = ()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes = ()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner = (winner) =>{
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const resetGame = ()=>{
    turnX=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    clickCount = 0;
}

newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);