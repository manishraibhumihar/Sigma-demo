//Q.1:- Trim and convert to Uppercase
let msg="help!";
newmsg=msg.trim();
console.log(newmsg.toUpperCase());


//Q.2:- Predict the output of the question
let name1="ApnaCollege";
console.log(name1.slice(4,9));//Cplle
console.log(name1.indexOf("na"));//2
console.log(name1.replace("Apna","Our"));//OurCollege

// Q.3:- Separate the 'college' from 'ApnaCollege' and replace 'l' to 't';
let q1="ApnaCollege";
console.log(q1.slice(4).replace("l","t"));

// Q.4:- for thee given starte of an aray, change it to final from using methods

let months=["january","july","march","august"];//Starting 
months.shift();
months.shift();
months.unshift("june");
months.unshift("july");
console.log(months);//end['june','july','march','agust']

// Q.5:- for the given start state off an array,change it to final from using splice
let start=['january','july','march','august'];
start.splice(0,2,"July","june");
console.log(start);

//Q.6:- return the index of the "javascript" from the given array,if it was reversed.
let lang=['c','c++','html','javascript','python','java','c#','sql'];
lang.reverse();
console.log('index of JavaScript :-  '+lang.indexOf('javascript'));
console.log(lang[4]);

//Q.7:- Create a nested array to show the following tic-tac-toe game state
let game=[['X',null,'O'],[null, 'X',null],['O',null,'X']];
console.log(game);