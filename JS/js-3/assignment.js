// Qs1.Write a JavaScript program to get the first n elements of an array .[n can be any positive number].
//     For example :- for array [7 , 9 , 0 , -2 ] and n = 3 
//     Print,[ 7 , 9 , 0 ]
let arr=[7,9,0,-2];
let n=3;
let ans=arr.slice(0,n);
console.log(ans);


// Qs2.Write a JavaScript program to get the last n elements of an array . [n can be any positive number].
//     For example :- for array [7 , 9 , 0 , - 2 ] and n = 3 
//                    Print,[ 9 , 0  , - 2 ]
let arr1=[7,9,0,-2];
let n1=3;
let ans1=arr1.slice(arr1.length-n);
console.log(ans1);

// Qs3.Write a JavaScript program to check whether a string is blank or not .
let str=prompt("E ter youre name:- ");
if(str.length==0){
    console.log("String is empty");
}else{
    console.log("String contant is:- "+ str);
}

// Qs4.Write a JavaScript program to test whether the character at the given (character) index is lowercase.
let str1="ManIsh rai";
let idx=3;
if(str1[idx]==str1[idx].toLowerCase()){
    console.log("String index"+str[idx]+"is lowerCase");
}else{
    console.log("String index"+str[idx]+"is upperCase");
}

// Qs5.Write a JavaScript program to strip leading and trailing spaces fro mastring.
let str2=prompt("Enter rendam string: ");
console.log(`orignal string = ${str2}`);
console.log(`after triming the string = ${str2.trim()}`);

// Qs6.Write a JavaScript program to check if an element exists in an array or not
let arr2 =["hello", 'a ',23,64,99,-6];
let item = 64;
if(arr2.indexOf(item)!=-1){
    console.log("element exists in array");
}else{
    console.log("element doesn't exist in array");
}