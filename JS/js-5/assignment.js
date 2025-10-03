// Qs1.Create a program that generates a random number representing a dice roll.
// [The number should be between 1 and 6].
let dice=Math.floor(Math.random()*6)+1;
console.log(dice);

// Qs2.Create an object representing a car thats torest he following properties for the car :name,model,color.Print the car’s name.
let car={
    name:"Fortuner",
    model:"2013",
    color:"white",
}
console.log(car.name);

// Qs3.Create an object Person with their name,age and city.Edit their city’s original value to change it to“NewYork”. Add a new property country and set it to the United States.
let person={
    name:"Ankit",
    age:"18",
    city:"Siwan",
}
console.log(`old city is ${person.city}`);
console.log(`new city is ${person.city="NewYork"}`);

