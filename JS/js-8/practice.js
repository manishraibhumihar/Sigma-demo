// question 2

let arr=[10,20,30,40,50,5,2]
let min= arr.reduce((min,el)=> {
    if(min<el){
        return min;
    }else{
        return el;
    }
})

console.log(min);

//question 1


let arr2=[20,30,40,50];
let ans=arr2.every((el)=> el % 10 == 0);
console.log(ans);