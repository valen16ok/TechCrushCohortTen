let age = 30

if(age >= 18){
    console.log("You are an adult")
    //code to execute if condition is true
} else{
    console.log("You are a minor")
    //code to execute if condition is false
}

let score = 85;
if(score >= 70){
    console.log("Grade A");
} else if(score >= 60 && score < 70){ //60 - 69
    console.log("Grade B");
} else if(score >= 50 && score < 60){ //50 - 59
    console.log("Grade C");
} else {
    console.log("Grade F");
}

let signUpName = "Valentine";
let signUpPassword = "123456";

if(signUpName === "Valentine" && signUpPassword === "123456"){
    console.log(`Welcome, ${signUpName}`); //String literals
} else if(signUpName !== "Valentine" || signUpPassword !== "123456"){
    console.log("Invalid password or username");
} else{
    console.log("Invalid credentials");
}

let votersCard = true;
let citizen = false;

if(votersCard && citizen){
    console.log("You are eligible to vote");
} else if(!votersCard){
    console.log("You are not eligible to vote");
} else if(!citizen){
    console.log("You are not a citizen");
} else{
    console.log("You are not eligible to vote");
}

let gender = "male"

if (gender === "male") {
    console.log("you are male")
} else if(gender === "female"){
    console.log("you are female")
} else{
    console.log("you are trans")
}
