let str=["hi","hello","bye","!"];
function concat(arr){
    let result="";
    for(let i=0;i<arr.length;i++){
        result += arr[i];
    }
    return result;
}