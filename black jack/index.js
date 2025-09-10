const startBtn =document.getElementById("start-btn");
const newCardBtn =document.getElementById("new-card-btn");
const resultEl =document.getElementById("result");
const sumEl =document.getElementById("card-sum");
const cardEl =document.getElementById("card-values");

let sum = 0;
let pickedCards = "";

startBtn.onclick = startGame;
newCardBtn.onclick = playGame;

 function playGame() {
  
    if (sum <21){
  let cardvalue = Math.floor(Math.random() * 11) +1;
  sum =sum + cardvalue;
  pickedCards =pickedCards + " " + cardvalue;
  cardEl.innerHTML = pickedCards;
  sumEl.innerHTML = sum;

  if(sum !== 0 ) {
    startBtn.innerHTML ="Restart";
  }
}
 if (sum === 21) {
    resultEl.innerHTML = "Result: You have won!!";
 }
 if(sum >21){
     resultEl.innerHTML = "Result: You Lose";
 }
 }
function startGame(){
    if (sum===0){
        playGame();
        startBtn.innerHTML ="Restart";
    }else {
        restartGame();
    }

}
 
function restartGame(){
    sum = 0
    pickedCards = ""
    cardEl.innerHTML = pickedCards;
  sumEl.innerHTML = sum;
  startBtn.innerHTML = "Start Game";
  resultEl.innerHTML = "Result: ";
}