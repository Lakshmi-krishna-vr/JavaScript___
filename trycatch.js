try{
    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));

    if (num2 === 0) {
        throw new Error("division by zero is not allowed");
    }
    let re=num1/num2;
    console.log("Result =", re);}
    catch(error){
        console.log("Error:", error.message);

    
    

}

finally {
    console.log("Program execution completed.");
}