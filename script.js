const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const aiBtn = document.getElementById("ai");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

let currentPlayer = "X";
let gameActive = true;
let vsAI = false;

let board = ["","","","","","","","",""];

let scorePlayerX = 0;
let scorePlayerO = 0;

const clickSound = new Audio("sounds/click.mp3");
const winSound = new Audio("sounds/win.mp3");
const winConditions = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click",handleClick);
});

restartBtn.addEventListener("click",restartGame);

aiBtn.addEventListener("click",()=>{
vsAI=true;
restartGame();
statusText.textContent="Player X vs AI 🤖";
});

function handleClick(){

const index=this.getAttribute("data-index");

if(board[index]!==""||!gameActive){
return;
}

clickSound.play();

board[index]=currentPlayer;
this.textContent=currentPlayer;

checkWinner();

currentPlayer=currentPlayer==="X"?"O":"X";

if(gameActive){
statusText.textContent="Player "+currentPlayer+"'s Turn";
}

if(vsAI && currentPlayer==="O" && gameActive){
setTimeout(aiMove,500);
}

}

function aiMove(){

let emptyCells=board
.map((val,index)=>val===""?index:null)
.filter(v=>v!==null);

let randomIndex=emptyCells[Math.floor(Math.random()*emptyCells.length)];

board[randomIndex]="O";

cells[randomIndex].textContent="O";

checkWinner();

currentPlayer="X";

if(gameActive){
statusText.textContent="Player X's Turn";
}

}

function checkWinner(){
    

for(let condition of winConditions){

const a=board[condition[0]];
const b=board[condition[1]];
const c=board[condition[2]];

if(a===""||b===""||c===""){
continue;
}

if(a===b && b===c){

gameActive=false;

statusText.textContent="🎉 Player "+a+" Wins!";

winSound.play();

confetti();

if(a==="X"){
scorePlayerX++;
scoreX.textContent=scorePlayerX;
}else{
scorePlayerO++;
scoreO.textContent=scorePlayerO;
}

return;
}
}

if(!board.includes("")){
statusText.textContent="Draw 🤝";
gameActive=false;
}

}

function restartGame(){

board=["","","","","","","","",""];

gameActive=true;

currentPlayer="X";

statusText.textContent="Player X's Turn";

cells.forEach(cell=>{
cell.textContent="";
});

}