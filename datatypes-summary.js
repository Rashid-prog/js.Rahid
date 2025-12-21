// primitive  ye call by value hota hai.

// 7 Types 
// 1 = String 
// 2 = Number 
// 3 = Boolean 
// 4 = null
// 5 = undefined 
// 6 = symbol -> kisi bhi value ko unique bnane ke liyea use hota hai.
// 7 = BigInt 

const score = 100 
const scoreValue = 100.4

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 352637867215567n



// Reference Type (Non Premitive)

// 1 = Array
// 2 = Objects (important)
// 3 = Functions

const heros = ["spiderman", "Ironman", "Thor"]
let myObj ={
    name: "Rashid",
    age: 20,
}

const myFunction = function(){
    console.log("Hello World");
}

console.log(typeof bigNumber);