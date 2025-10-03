let btn=document.querySelector('button');
let input=document.querySelector('input');
let ul=document.querySelector('ul');
let btn1=document.querySelector('#b1');


btn.addEventListener('click',()=>{
    let new1=document.createElement('li');
    new1.innerText=input.value;
    input.value="";

    let delbtn=document.createElement('button');
    delbtn.style.backgroundColor='red';
    delbtn.innerText='X';
    delbtn.classList.add('delete');

    new1.appendChild(delbtn);
    ul.appendChild(new1);

    delbtn.addEventListener('click',()=>{
        new1.remove();
    })
})
