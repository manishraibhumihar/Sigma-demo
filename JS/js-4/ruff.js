// let i=0;
// for(i=1;i<=5;i++){
//     console.log(i);
// }

let num=prompt('enter number');
num=parseInt(num);
for(let j=num;j<=num*10;j=j+num){
    console.log(j);
}
// favorite movie
let favMovie="Chhava";
let guess=prompt("Guess movie name");
while((guess!=favMovie)&&(guess!="quit")){
    guess=prompt("Wrrong guess! please try again")
}

// todo app useing only js
let todo=[]