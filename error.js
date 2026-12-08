try {
    let result = 10 / 0;
    console.log(result)
    undefinedFunction()
    console.log("This line will NOT run.")
} catch (error){
    //This runs ONLY if something goes wrong
    console.log("An error occured: " + error.message)
} finally{

}

console.log("The program continues here.")
