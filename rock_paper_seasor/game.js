let usersscore =0;
let computerscore =0;

const choice = document.querySelectorAll(".choice")
choice.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener("click",() => {
        console.log("choices was clicked");

    })
})