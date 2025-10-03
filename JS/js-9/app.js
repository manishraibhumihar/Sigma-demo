let pera1=document.createElement("p");
pera1.innerText="hey i am red";
document.querySelector("body").append(pera1);

pera1.classList.add("red");

let h3=document.createElement('h3');
h3.innerText="i am blue";
document.querySelector('body').append(h3);

h3.classList.add("blue");



let div=document.createElement('div');
let h1=document.createElement('h1');
let p=document.createElement('p');

h1.innerText="i am inner div";
p.innerText="ME TOOO!";

div.append(h1);
div.append(p);

div.classList.add('box');

document.querySelector('body').append(div);
// let links= document.querySelectorAll('.box a');
// for(let i=0;i<links.length;i++){
//     links[i].style.color="yello"
// }