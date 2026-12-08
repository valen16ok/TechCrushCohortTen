let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"]

console.log(students[0])
console.log(students[2])
console.log(students[4])

console.log(students.length)

console.log(students[students.length - 1])      
console.log(students[4])

//array methods
//methods - functions belonging to a class, which it's objects can carry out
students.pop()
students.push("Femi")
console.log(students)

//shift() - removes the first item from an array
//unshift() - adds an item to the beginning of an array

students.unshift("Ola")
console.log(students)

//higher order array methods
//foreach
let fruits = ["Mango", "Orange", "Banana","Pawpaw"]

// Print each fruit
fruits.forEach(function(fruit){
    console.log("I love" + fruit)
})

fruits.forEach((fruit) => {
    console.log("I like" + fruit);
})

let arrOfNums = [1,2,3,4,5,6]
arrOfNums.forEach((num) => {
    console.log(num * 2);
})

//MAP
let doubledNums = arrOfNums.map((num) => {return num * 2})
console.log(doubledNums)

let prices = [500, 1200, 800, 3000]
let pricesWithVAT = prices.map(function(price){
    return price * 1.1
})

console.log(prices)
console.log(pricesWithVAT)

//Classwork
const studentScores = [22, 45, 78, 90, 34, 67, 88, 92, 35, 70]

const passingScores = studentScores.filter(function(score){
    return score >= 70
})
console.log(passingScores);

const failingScores = studentScores.filter(score => score <= 70)
console.log(failingScores);

let student2 = [
    {name: "Amara", score: 45},
    {name: "Biodun", score: 71},
    {name: "Cynthia", score: 82}
]

const passingScores2 = studentScores.find(score => score > 70)
console.log(passingScores2)

const passingScore2Index = studentScores.findIndex(score => score > 70)
console.log(passingScore2Index)

//Classwork
let myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50]
//1.
console.log(myNumbers[0])
console.log(myNumbers.length - 1)
//2.
myNumbers.push(55)
//3.
myNumbers.unshift()
//4.
myNumbers.shift(5)
//5.
const byThree = myNumbers.forEach(function(num){
    num * 3
})
//6
const byTwo = myNumbers.map(num => num * 2)
//7
const grtThan25 = myNumbers.filter(num => num > 25)
//8
const firstNumGrtThan30 = myNumbers.find(num => num > 30)
//9
const indexOfFirstNum = myNumbers.findIndex(num => num > 30)
//10
console.log(myNumbers)
console.log(myNumbers.length)