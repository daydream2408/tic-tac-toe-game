let boxes=document.querySelectorAll(".box");
let rsetbtn=document.querySelector("#reset-btn");
let newbtn=document.querySelector("#new-btn");
let msgcoint=document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let contain= document.querySelector("#container")
let count =0;


let turn = true;
// possible set of position to win
const winpattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8]

];
//reset game
const resetgame = ()=>{
    msgcoint.classList.add("hide");
     turn = true;
     count =0;
     enablelebox();

};
// mark boxes with x and o
boxes.forEach((box)=>{
    box.addEventListener("click",() =>{
        console.log("box clicked");

        if(turn){

            box.innerHTML="X";
            count++;
            turn=false;
        }
        else{
           box.innerHTML="O";
           count++;
           turn = true;
        }
        box.disabled=true;
       
        checkwinner();
    });
});
// check for winner
const checkwinner=()=>{
    for(pattern of winpattern ){
    
    
    let pos1val = boxes[pattern[0]].innerHTML;
    let pos2val = boxes[pattern[1]].innerHTML;
    let pos3val = boxes[pattern[2]].innerHTML;
    
    if(pos1val!="" && pos2val!=""&&pos3val!=""){

        if(pos1val==pos2val && pos2val==pos3val){
            console.log("winner","is",pos1val);
            showwinner(pos1val);
        }
    }
   }
    if(count==9){
         nowinner();
        }

};
// disable the boxes after use
const disablebox = ()=>{
  for(let box of boxes){
    box.disabled=true;

  }

};
// enable boxes to be used again
const enablelebox = ()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerHTML="";
  }

};
// diplay winner
const showwinner = (winner)=>{
 
    msg.innerHTML=`congratulations, winner is ${winner}`
    msgcoint.classList.remove("hide");
    disablebox();
    count =0;
};
//display draw
const nowinner = ()=>{
    msg.innerHTML=`Draw!!`
    msgcoint.classList.remove("hide");
    disablebox();
    count =0;
};

newbtn.addEventListener("click", resetgame);
rsetbtn.addEventListener("click", resetgame);