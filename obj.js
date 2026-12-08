let studentData = {
    name: "Ada",
    age: 20,
    course: "Frontend Development",
}
console.log(studentData)

//accessing object properties
let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true,
}
console.log(student.name)
console.log(student.age)
console.log(student.department)
console.log(student.isEnrolled)

//access with [""]
console.log(student["name"])
console.log(student["age"])
console.log(student["department"])
console.log(student["isEnrolled"])

//naming conventions in js
// 1. Use camelCase or snake_case for property names (variable names) and function names e.g firstName, calculateTotal
// 2. Use PascalCase for class names e.g. Person, Car, Student
// 3. Use UPPERCASE for constants. For example: MAX_VALUE, PI, API_KEY
// 4. Avoid using special characters or spaces in names. Stick to letters, numbers, and underscore.
// 5. Be descriptive and meaningful with your names to improve code readability.

let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000
};

//Add an existing property
phone.color = "Phantom Black"
console.log(phone.color)

//Update an existing property
phone.price = 320000;
console.log(phone.price)

//Delete an existing property
delete phone.model
console.log(phone.model)

//Display on the console to confirm the changes
console.log(phone)

//Destructuring of an object
let employee = {
    name: "Tunde Balogun",
    role: "Frontend Developer",
    salary: 450000,
    city: "Lagos"
}


const {name, role, salary, city} = employee;
const {name : fullName, role: jobRole} = employee; //renaming variables

console.log(name)
console.log(role)
console.log(salary)
console.log(city)
