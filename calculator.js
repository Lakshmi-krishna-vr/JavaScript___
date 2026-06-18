function add(a,b){
    return a+b;
}

function substract(a,b){
    return a-b;
} 

function multiply(a,b){
    return a*b;}

function divide(a,b){
    if(b==0){
        return "divison by zero is not possible";
    }
    return a/b;
}

let a= Number(prompt("Enter the first number:"));
let b=Number(prompt("Enter the second number :"));
console.log("num1=",a);
console.log("num2=",b)


let sum=add(a,b);
let diff=substract(a,b);
let product=multiply(a,b);
let div= divide(a,b);

console.log("Addition =",sum);
console.log("subraction=",diff);
console.log("division =",div);
console.log("multiplication",product);