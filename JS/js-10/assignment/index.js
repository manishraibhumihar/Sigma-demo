let box=document.querySelector('.box');
let inp=document.querySelector('#in');
box.addEventListener('mouseout',function(){
    console.log("mouse is out");
})
inp.addEventListener('keypress',function(){
    console.log("key is press");
})