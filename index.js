let userInputEl= document.getElementById("userInput");

let bombImgEl =document.getElementById("bombImg");
let errorMsg = document.getElementById("errorMsg");
let timerEl= document.getElementById("timer");

let counter=10;
  let intervalId =setInterval(()=>{
   counter = counter-1;

   timerEl.textContent=counter;
   if(counter ===0){
       clearInterval(intervalId);
       bombImgEl.src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgk3_IlO-qLrvdM4JQaeBQIYBUhlbuyIgGVA&s";

   }


},1000);

function onChangeUserInput(event){
   if (event.target.value ==="defuse" && event.key ==="Enter" && counter>0){

      clearInterval(intervalId);
      bombImgEl.src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6pEYg6Hal_1TOrUyFfpr1BCm0exTuTD4XMA&s" ;


}
  


else{
    if(counter !==0 &&event.target.value !=="defuse" && event.key ==="Enter" && counter>0){
       clearInterval(intervalId);
       bombImgEl.src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgk3_IlO-qLrvdM4JQaeBQIYBUhlbuyIgGVA&s";

   }
   

}


}
      



userInputEl.addEventListener("keyup",onChangeUserInput)

