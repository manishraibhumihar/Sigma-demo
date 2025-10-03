let todo = [];
let req = prompt(" || Enter youre request || ");
while(true){
    if(req == "quit"){
        console.log("Quit from todo application");
        break;
    }
    else if(req=="add"){
        console.log("-------------------");
        todo.push(req);
        console.log("Add Successfull");

    }
}