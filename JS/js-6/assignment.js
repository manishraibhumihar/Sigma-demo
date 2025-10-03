// Note - Some questions might take more time to solve as it will take time for any coding beginner to build logic for approaching such programming problems.
// These questions are based on programming logic, not on development. So, please don’t hesitate to lookat the solution and try to understand the approachused.

// Qs1. Writea JavaScript function that returns array elements largerthan a number.
let arr=[55,65,89,75,45];
let num=56;
function findLarge(arr,num){
    for(let i=0;i<arr.length;i++){
        if(arr[i]>num){
            console.log(arr[i]);
        }
    }

}

findLarge(arr,num);

// Qs2. Writea JavaScript function to extract unique characters from a string. Example:str=“abcdabcdefgggh” ans=“abcdefgh”
let arr1=["abcdabcdefgggh"];
function getUnique(arr1){
    let ans="";
    for(let i=0;i<arr1.length;i++){
        let currChar=arr1[i];
        if(ans.indexOf(currChar)==-1){
            ans+=currChar;
        }
    }
    return ans;
}

console.log(getUnique(arr1));

// Qs3. Writea JavaScript function that accepts a list of country names as input and returns the longest country name as output. Example:country=["Australia","Germany","UnitedStatesofAmerica"]output:"UnitedStatesofAmerica"
let country=["Australia","Germany","UnitedStatesofAmerica"];
function longestName(country){
    let ansIdx=0;
    for(let i=0;i<country.length;i++){
        let ansLen=country[ansIdx].length;
        let currLen=country[i].length;
        if(currLen > ansLen){
            ansIdx = i;
        }
    }
    return country[ansIdx];
}

console.log(longestName(country)) ;

// Qs4. Writea JavaScript function to count the number of vowels in a String argument.
let str="apnacollege"
function countVowels(str){
    let count="";
    for(let i=0;i<str.length;i++){
        if(str.charAt(i) == "a" ||
           str.charAt(i) == "e" ||
           str.charAt(i) == "i" ||
           str.charAt(i) == "o" ||
           str.charAt(i) == "u" 
        ){
            count++;
        }
    }
    return count;
}
console.log(`Total vowel in this string is ${countVowels(str)}`);
// Qs5. Writea JavaScript function to generate a random number with in a range(start,end)
function getrandom(start,end){
    let diff= end-start;
    let random= Math.floor(Math.random()*diff)+start;
    console.log(random);
}
getrandom(5,10);