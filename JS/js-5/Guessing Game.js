let range=prompt("Enter your max range");
let guess=Math.floor(Math.random()*range)+1;
let userGuess=prompt("Enter your guess");
while(true){
if(userGuess==="Quit"){
    console.log("User quit the game");
    break;
}
if(userGuess==guess){
    console.log(`congratulations your guess ${userGuess} is correct`);
    break;
}
else if(userGuess < guess){
    console.log("Your guess is to small please enter large number");
    userGuess = prompt("enter large number");
}
else if(userGuess > guess){
    console.log("Your guess is to large please enter small number");
    userGuess=prompt("Enter small number");
}
}