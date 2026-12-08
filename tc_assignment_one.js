//1.Movie Ticket Pricing
let age = 10

if (age < 12){
    console.log("#1,000")
} else if (age >= 12 && age <=17){
    console.log("#1,500")
} else if (age >= 18){
    console.log("#2,500")
}
else {
    console.log("Invalid age")
}

//2. Temperature Checker
let temperature = 25
if(temperature < 20){
    console.log("It's cold")
} else if(temperature >= 20 && temperature <= 30){
    console.log("The weather is warm")
} else if(temperature > 30){
    console.log("It's hot")
}
else {
    console.log("Invalid amount")
}

//3.Delivery Fee Calculator
let orderAmount = 80000
if(orderAmount < 20000){
    console.log("#2000 delivery fee")
} else if(orderAmount >= 20000 && orderAmount <= 49999){
    console.log("#1000 delivery fee")
} else if(orderAmount >= 50000) {
    console.log("Free delivery")
} else{
    console.log("Invalid amount")
}

//4. Employee Salary Bonus
let employeeSalary = 50000
let yearsOfService = 7
if(yearsOfService < 5){
    console.log(`${employeeSalary}`)
} else if(yearsOfService >= 5 && yearsOfService <= 9){
    console.log(`${employeeSalary * 0.1}`)
} else if (yearsOfService >= 10){
    console.log(`${employeeSalary * 0.2}`)
} else {
    console.log("Invalid amount")
}

//5.Water Tank Status
let waterLevel = 50
if(waterLevel >= 0 && waterLevel <= 20){
    console.log("Water level is low.")
} else if(waterLevel >= 21 && waterLevel <= 70){
    console.log("Water level is moderate.")
} else if(waterLevel >= 70 && waterLevel <= 100){
    console.log("Water tank is almost full.")
} else {
    console.log("Invalid amount")
}

