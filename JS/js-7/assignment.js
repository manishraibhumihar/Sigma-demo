// Qs1. Write an arrow function named array Average that accepts an array of numbers and returns the average of those numbers.
let arr=[5,6,8,7];
let array=(arr) =>{
    let total=0;
    for(let number of arr){
        total += number;
    }
    return total / arr.length;
}

// Qs2. Write an arrow function named is Even() that takes a single number as argument and returns if it is even or not.
let even=(n)=>{
    if(n%2==0){
        console.log(`${n} is even number`);
    }
    else{
        console.log("it is not even number");
    }

}

// Qs3. What is the out put of the following code : 

const object={
    message:'Hello,World!',
    logMessage(){
        console.log(this.message);
    }
};
setTimeout(object.logMessage,1000);

// Qs4.What is the output of the following code:
  
let length=4;
function callback(){
    console.log(this.length);
}
const object1={
    length:5,
    method(callback){
        callback();
    },
};
object1.method(callback,1,2);
