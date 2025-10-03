let usersscore =0;
let computerscore =0;

const choice = document.querySelectorAll(".choice");
const msg = document.querySelector("#massage");

const gencomputerchoice = () =>{
    const options = ["rock","paper","scissors"];
  const randIdx =  Math.floor(Math.random()*3);
  return options[randIdx];
}
const drawGame= () =>{
   console.log("Game was Draw!") ;
    msg.innerText= ("Game was Draw!.Play again");
}
const showWinner = (usersWin) =>{
    if(usersWin){
        console.log("You Win!");
        msg.innerText = ('you Win'); 
    }
    else{
         console.log("You Lose");
         msg.innerText = ('you Win'); 
    }
}
const playGame = (userschoice)=>{
console.log("users choice=", userschoice);
 
const computerchoice = gencomputerchoice();
console.log("computer choice=", computerchoice)
if(userschoice== computerchoice){
   drawGame();}
   else{
    let usersWin = true;
    if( userschoice =="rock"){
        usersWin = computerchoice ==="paper"? false:true;
    }
    else if( userschoice =="paper"){
        usersWin = computerchoice ==="scissors"? false:true;
    }
    if( userschoice =="scissors"){
        usersWin = computerchoice ==="rock"? false:true;
    }
    showWinner(usersWin);
   }

};
choice.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click",() => {
        const userschoice = choice.getAttribute("id");
       
        playGame(userschoice);

    })
})