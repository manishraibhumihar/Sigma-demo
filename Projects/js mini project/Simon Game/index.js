
let gamSeq=[];
let userSeq=[];

let started = false;
let level=0;

let btns=["yellow","red","purple","blue"];

let h2=document.querySelector("h2");


document.addEventListener("keypress",function (){
    if(started == false){
        console.log("game started");
        started = true;

        levelUp();
    }
   
})
function flashbtn(btn){
    btn.classList.add('flash');
    setTimeout(()=>{
        btn.classList.remove('flash');
    },250);

}
function userFlashbtn(btn){
    btn.classList.add('userFlash');
    setTimeout(()=>{
        btn.classList.remove('userFlash');
    },250);

}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;

    let rendId=Math.floor(Math.random()*3);
    let rendColor=btns[rendId];
    let rendbtn=document.querySelector(`#${rendColor}`);
    gamSeq.push(rendColor);
    console.log(gamSeq);
    flashbtn(rendbtn);

}
function checkAns(idx){
    if(userSeq[idx] == gamSeq[idx]){
        if(userSeq.length == gamSeq.length){
            setTimeout(levelUp,1000);
        }
        console.log("Same value");
    }else{
        h2.innerHTML=`Game over,Your score was<b> ${level}</b>,<br> Press any key to start`;
        document.querySelector('body').style.backgroundColor='red';
        setTimeout(()=>{
            document.querySelector('body').style.backgroundColor='white';
        },500);
        reset();
    }
    
}

function btnPress(){
    let btn=this;
    userFlashbtn(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);


}

let btnss=document.querySelectorAll(".btn");
for(btn of btnss){
    btn.addEventListener('click',btnPress);
}

function reset(){
    started = false;
    gamSeq = [];
    userSeq = [];
    level = 0;
}