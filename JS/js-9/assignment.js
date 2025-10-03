let inp = document.createElement('input');
let btn = document.createElement('button');
document.querySelector('body').append(inp);
document.querySelector('body').append(btn);

btn.innerText="Click me";

inp.setAttribute('placeholder','ussername');
btn.setAttribute('id','btn');

// question 3
let btn1=document.querySelector("#btn");
btn.classList.add("btnData");