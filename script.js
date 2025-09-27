let boxes = document.querySelectorAll(".box");
let resetGame = document.querySelector("#reset");


let patterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]

];
let array = ["","","","","","","","","",];


let currentPlayer = "X";
let gameOver = false;


function checkWinner(){
  for(let i = 0; i < patterns.length; i++){
    let a = patterns[i][0];
    let b = patterns[i][1];
    let c = patterns[i][2];

    if(array[a] !== "" && array[a] === array[b] && array[b] === array[c]){
      return array[a];
    }
  }
  let filled = true;

  for(let i = 0;i<array.length; i++){
    if(array[i] == ""){
      filled = false;
      break;
    }
  }
  if(filled) return "draw";

  return null;
 
  
}

boxes.forEach(function(btn){
  btn.addEventListener("click",function(){
    if(array[btn.id] === "" && !gameOver){
      console.log(btn.id)
      array[btn.id]  = currentPlayer;
      btn.innerText = currentPlayer;
      
      let winner = checkWinner();
      if(winner){
        if(winner === "draw"){
          document.querySelector(".result").textContent = `Game is Draw`
        }else{
          document.querySelector(".result").textContent = `Winner is ${winner}`
          gameOver = true;
          boxes.forEach(function(box){
            box.style.pointerEvents = 'none';
           
          })
        }
      }




      currentPlayer = (currentPlayer === "X") ? "O" : "X";
      console.log(array)
      
    }
 
  })

})


resetGame.addEventListener("click",function(){
  boxes.forEach(function(reset){
    reset.innerText = ""; 
    document.querySelector(".result").classList.add("hide");
    reset.style.pointerEvents = 'auto';
  })
  for(let i = 0; i< array.length; i++){
      array[i] = "";
       
    }
   

    currentPlayer = "X";
    gameOver = false;



})

