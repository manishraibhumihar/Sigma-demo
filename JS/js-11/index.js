// function one(){
//     return 1;
// }

// function two(){
//     return one() + one();

// }
// function three(){
//     let ans = two() + one();
//     console.log(ans);
// }

// three();


// let h1=document.querySelector("h1");

// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color=color;
//             resolve("color changerd");
//         },delay);
//     })
// };
// async function demo(){
//     await changeColor("red",1000);
//     await changeColor("green",1000);
//     await changeColor("blue",1000);
//     changeColor("yellow",1000);
// }
    
// }
// changeColor("red",1000)
// .then(()=>{
//     console.log("color change to red");
//     return changeColor("orange",1000);
// })
// .then(()=>{
//     console.log("color change to orange");
//     return changeColor("green",1000);
// })
// .then(()=>{
//     console.log("color change to green");
//     return changeColor("blue",1000);
// })
// .then(()=>{
//     console.log("color change to blue");
// })
// changeColor("red",1000,()=>{
//    changeColor("orange",1000,()=>{
//     changeColor("blue",1000);
//    });
// });

// function saveToDB(data,success,failure){
//     let internetSpeed = Math.floor(Math.random()*10)+1;
//     if(internetSpeed > 4){
//         success();
//     }else{
//         failure();
//     };
// };
    
// }
// saveToDB(
//     "hello",()=>{
//     console.log("success1:Your data was saved:");
//     saveToDB(
//         "seccess1: hello",
//         ()=>{
//             console.log("success2: Your data was saved:");
//             saveToDB(
//                 "hello my friends",
//                 ()=>{
//                      console.log("success3: Your data was saved:");
//                 },
//                 ()=>{
//                     console.log("failure3: weak connection");
//                 }
//             );
//         },
//         ()=>{
//             console.log("failure2: weak connection");
//         });
//     },
// ()=>{
//     console.log("failure1:weak connection:");
// })

// function saveToDB(data){
//     return new Promise((success,failure)=>{
//         let internetSpeed=Math.floor(Math.random()*10)+1;
//         if(internetSpeed > 4){
//             success("Success: Data was saved");
//         }else{
//             failure("Failure: weak connection");
//         }
//     })
// }

// let request=saveToDB("hello ");
// request.then(()=>{
//     console.log("success1");
//     return saveToDB("hello baba");
// })
// .then(()=>{
//     console.log("success2");
//     console.log(request);
// })
// .catch(()=>{
//     console.log("failure");
//     console.log(request);
// });
// function getnum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();
//         },1000);
//     });
// };
// async function demo(){
//     await getnum();
//     await getnum();
//     getnum();
// }

// let jsonr='{"fact":"Many cats love having their forehead gently stroked.","length":52}';
// let validjson=JSON.parse(jsonr);
// console.log(validjson);



let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
let country = "nepal";

btn.addEventListener("click",async ()=>{
    getCollageData();
})


async function getCollageData(){
    try{
        let res = await JSON.parse(url+country);
        console.log(res);
    }catch(e){
        console.log("Error-",e);
    }
}


