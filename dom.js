let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msgs = document.querySelector("#msg");
const msg_containers=document.querySelector(".msg_container");
const compscores=document.querySelector("#comp-score");
const userscores=document.querySelector("#user-score");


const gencompchoice=() => {
    const options=["rock","paper","scissor"];
    const choiceidx=Math.floor(Math.random()*3);
    return options[choiceidx];
}

const drawgame=()=>{
      console.log("Draw match!! Play again.");
      msgs.innerText="Match is draw!!";
      msg_containers.style.backgroundColor="blue";
 }

const playgame=(userchoice) =>{
    console.log("user choice=",userchoice);
    const compchoice=gencompchoice();
    console.log("computer choice=",compchoice);

    const showwinner=(userwin) => {
        if(userwin){
            msgs.innerText="You win!!";
            msg_containers.style.backgroundColor="green";
            userscore++;
            userscores.innerText=userscore;
        }
        else{
         msgs.innerText="You lost!!";
          msg_containers.style.backgroundColor="red";
          compscore++;
          compscores.innerText=compscore;
        }
    }

    if(userchoice===compchoice){
        drawgame();
    }
    else{
        let userwin=true;
        if(userchoice==="rock"){
            userwin= compchoice==="paper"? false:true; 
        }
        else if(userchoice==="paper"){
            userwin=compchoice==="scissor"? false:true;
        }
        else{
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    });
});

