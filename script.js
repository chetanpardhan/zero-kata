let boxes = document.querySelectorAll(".box");
let rest = document.querySelector("#reset");
let newbton = document.querySelector("#newB");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
// player1, player2;
let turn=true;
const win_pattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]

];
let p1="X";
let p2="O";
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turn)
        {box.innerText = p1;
            turn=false;
            p1.setstyle("-fix-color:#008000");
        }else{
            box.innerText= p2;
            turn=true;
            
        }
        box.disabled= true;

        checkWinner();
    });
});

const disablebtn = () => {
    for(box of boxes)
        {box.disabled = true;
}}

const enablebtn = () => {
    for(box of boxes)
        {box.disabled = false;
            box.innerText= "";
}
}

const showWinner = (winner) => {
    msg.innerText = `congratulation Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disablebtn();
};

const checkWinner = () => {
for (let pattern of win_pattern) { 
    let player1 = boxes[pattern[0]].innerText;
    let player2 = boxes[pattern[1]].innerText;
    let player3 = boxes[pattern[2]].innerText;

    if (player1 != "" && player2 != "" && player3 != "")
   { if(player1 == player2 && player2 == player3){
        console.log("winner",player1);
        showWinner(player1);
       
    }
}
}

};
const resetgame = () => {
    turn = true;
    enablebtn();
    msgcontainer.classList.add("hide");

};

newB.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);
