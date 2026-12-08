//function without params
function add(){
    let a = 20
    let b = 20
    let c = a + b
    console.log(c)
}

//function with params
function add2(num1,num2){
    console.log(`${num1 + num2}`)
}

function displayName(name){
    console.log(`Hello ${name}`)
}

displayName("Valentine")

function multiply(num1,num2){
    console.log(`${num1 * num2}`)
}

function subtract(num1,num2){
    console.log(`${num1 - num2}`)
}

function divide(num1,num2){
    console.log(`${num1 / num2}`)
}

function modulo(num1,num2){
    console.log(`${num1 % num2}`)
}

multiply(3,5)
multiply(4,5)
multiply(2,6)
multiply(2,6)

function greet(name){
    return `Welcome to our site dear ${name}`
}

console.log(greet("Valentine"))

//console.log() is used to display stuff on the console, usually for debugging.
//return does not display, it gives back something after the function runs. It is a crucial part of the function. It is usually the last thing in a function.

function ageChecker(age){
    if(age >= 18){
        return "You be Egbonnnn"
    } else{
        return "Small pikin"
    }
}

console.log(ageChecker(16))
console.log(ageChecker(18))

const greet_two = function(name){
    return "Hi" + name
}

//Regular:
function multiply(a,b) { return a * b}

//Expression:
const multiply2 = function(a,b) {return a * b}

//Arrow:
const multiply3 = (a,b) =>  {return a * b}
//arrow functions with one line
const oneLine = (name) => `HI!!! ${name}`
//arrow functions with one parameter
const double = num => num * 2

console.log(multiply3(4,5))
console.log(oneLine("Samuel"))
console.log(double(4))

const grader = (score) => {
    if(score >= 70){
        return "Grade A"
    } else if(score >= 50){
        return "Grade B"
    } else if (score >= 30){
        return "Grade C"
    } else {
        return "Grade F"
    }
}

console.log(grader(75))
console.log(grader(2))
console.log(grader(31))
console.log(grader(46))

//global scope
let schoolfees
const payFees = ()=>{
    schoolfees = 5000
    return schoolfees
}
console.log(payFees())
console.log("this is school fees: " + schoolfees)


//local scope
const payFees2 = () =>{
    let schoolfees2 = 5000
    return schoolfees2
}
console.log(payFees2())
console.log("this is school fees: " + schoolfees2)
