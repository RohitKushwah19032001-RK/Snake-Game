let board = document.querySelector(".board");
let foodX ;
let foodY ;

let snakeBody = [];

let snakeX = 3;
let snakeY = 4;

let velocityX = 0;
let velocityY = 0;

let gameOver = false;

let setIntervalID;


function randomfoodPosition (){
    foodX = Math.floor(Math.random()*14)+1;
    foodY = Math.floor(Math.random()*14)+1;
}

function moveSnake(e) {
   if(e.key==="ArrowUp" && velocityY !== 1) {
    velocityX = 0;
    velocityY = -1;
   }
     else if(e.key==="ArrowDown" && velocityY !== -1) {
    velocityX = 0;
    velocityY = 1;
   }
    else  if(e.key==="ArrowLeft" && velocityX !== 1) {
    velocityX = -1;
    velocityY = 0;
   }
    else  if(e.key==="ArrowRight" && velocityX !== -1) {
    velocityX = 1;
    velocityY = 0;
   }
   main()
}

function showGameover() {
    
        clearInterval(setIntervalID)
        document.removeEventListener("keydown",moveSnake)
    
}

function main(){

    if(snakeY <= 0  || snakeY > 14  || snakeX <=0 || snakeX > 14){
      gameOver = true;
 }   

    if(gameOver){
        return showGameover();
    }

   if(snakeX === foodX && snakeY=== foodY){
    randomfoodPosition();
    snakeBody.push([foodX,foodY])
   }
    
   for(let i = snakeBody.length-1; i > 0 ; i--){
     snakeBody[i] = snakeBody[i-1]
   }

let setHtml = `<div class='food' style='grid-area : ${foodY}/${foodX};'></div>`

    snakeX += velocityX;
    snakeY += velocityY;
    snakeBody[0]=[snakeX,snakeY];

for(let i = 0; i<snakeBody.length; i++){
          setHtml += `<div class='snake-head' id='div${i}'  style='grid-area : ${snakeBody[i][1]}/${snakeBody[i][0]};'></div>`

          if(i!==0 && snakeBody[0][1]===snakeBody[i][1] && snakeBody[0][0]===snakeBody[i][0]) {
        gameOver = true;
    }

    }
 
board.innerHTML = setHtml;
}

 randomfoodPosition();
main();

setIntervalID = setInterval(main,500);

document.addEventListener("keydown",moveSnake);

function reset() {
    location.reload()
}



