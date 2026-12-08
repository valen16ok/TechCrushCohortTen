console.log("Hello, World!")

var me = "Friday"
var me = "Esther"
me = "KGirl"

let myName = "Valentine"
myName = "Kboy"

const age = 25

console.log(me)
console.log(myName)
console.log(age)

let textStr = "Hello, class"
let testNum = 5
let testBool = false
let testUndefined
let testNull = null

console.log(textStr)
console.log(testNum)
console.log(testBool)
console.log(testUndefined)

let x = 25
let y = 4
// Arithmetic Operators
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);
console.log(x % y);

// Comparison Operators
console.log(x > y)
console.log(x < y)
console.log(x >= y)
console.log(x <= y)
console.log(x == y)
console.log(x === y)

/*
   == : equality operator
   === : strict equality operator
    != : inequality operator
    !== : strict inequality operator
    > : greater than operator
    < : less than operator
    >= : greater than or equal to operator
    <= : less than or equal to operator
*/

let hasId = true
let userAge = 14

console.log(hasId && userAge >= 18) // true
console.log(hasId || userAge >= 18) // true
console.log(!hasId) // false

let votersCard = true
let citizen = false

console.log(votersCard && citizen) //true && false = false
console.log(votersCard || citizen) //true || false = true
console.log(!votersCard) //false
console.log(!citizen) //true

/*
Assignment operators
= 
+=
*/

let a = 10
let b = 5
a += b
console.log(a) // 15
a -= b
console.log(a) // 10
a *= b
console.log(a) // 50
a /= b
console.log(a) // 15

// create 5 variables and assign them values of different data types. 
// Then, log each variable to the console.

let num3 = 20;
let string1 = "Hello";
let bool1 = true;
let undefinedVar;
let nullVar = null;

console.log(num1);
console.log(string1);
console.log(bool1);
console.log(undefinedVar);
console.log(nullVar);

//perform the following assignment operations on two numbers and print the results to the console:
//addition, subtraction, multiplication, division, increment, decrement and modulus.

let num1 = 10;
let num2 = 3;

console.log(num2 + num3); // addition
console.log(num2 - num3); // subtraction
console.log(num2 * num3); // multiplication
console.log(num2 / num3); // division
num1 += 1; //increment
num1 -= 1; //decrement

num2 += 1; // increment
num2 -= 1; // decrement

console.log(num2 % num3); // modulus

///using your comparison operators, compare the two numbers and print the results to the console. 
// Use the following comparison operators: ==, ===, !=, !==, >, <, >=, <=.

console.log(num1 == num2); // equality
console.log(num1 === num2); // strict equality
console.log(num1 != num2); // inequality
console.log(num1 !== num2); // strict inequality
console.log(num1 > num2); // greater than
console.log(num1 < num2); // less than
console.log(num1 >= num2); // greater than or equal to
console.log(num1 <= num2); // less than or equal to