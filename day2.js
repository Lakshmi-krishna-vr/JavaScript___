/* let name="john";
let admin;
admin=name;
alert(admin);

const buttonA= document.querySelector("#button_A");
const headingA = document.querySelector("#heading_a");


let count=0;

buttonA.onclick= () => {
    button_A.textContent="try again";
    headingA.textContent =`${count} clicks so far`;
    count++;
}; 

let name="lakshmi";
let age=20;
let college="saintgits college of engineering";
let course ="betch";
let city ="Thodupuzha";

console.log("====STUDENT PROFILE=====");
console.log("Name: "+name);
console.log("Age:" +age);
console.log("College:" +college);
console.log("course :" +course);
console.log("city :"+city);

let mathematics= 98;
let physics=90;
let chemistry=89;
let english=88;
let computerScience=90;

let totalMarks=mathematics+physics+chemistry+english+computerScience;

let average= totalMarks/5;

let percentage=(totalMarks/500)*100;

console.log("===== ACADEMIC REPORT =====");
console.log(`Mathematics      : ${mathematics}`);
console.log(`Physics          : ${physics}`);
console.log(`Chemistry        : ${chemistry}`);
console.log(`English          : ${english}`);
console.log(`Computer Science : ${computerScience}`);
console.log("--------------------------");
console.log(`Total Marks      : ${totalMarks}`);
console.log(`Average Marks    : ${average}`);
console.log(`percentage       : ${percentage}%`)


let foodExpense =3000;
let travelExpense=700;
let entertainmentExpense=400;
let miscellaneousExpense=1000;
let monthlyIncome=50000;
totalExpense =foodExpense+ travelExpense+entertainmentExpense+miscellaneousExpense;
let savings=monthlyIncome - totalExpense;
let expensePercentage =(totalExpense/monthlyIncome)*100;
console.log("===== MONTHLY BUDGET REPORT =====");

console.log(`Monthly Income        : ₹${monthlyIncome}`);
console.log(`Food Expense          : ₹${foodExpense}`);
console.log(`Travel Expense        : ₹${travelExpense}`);
console.log(`Entertainment Expense : ₹${entertainmentExpense}`);
console.log(`Miscellaneous Expense : ₹${miscellaneousExpense}`);

console.log("--------------------------------");

console.log(`Total Expense         : ₹${totalExpense}`);
console.log(`Savings              : ₹${savings}`);
console.log(`Expense Percentage   : ${expensePercentage}%`);


let weight= Number(prompt("Enter your weight in kg :"));
let height= Number(prompt("Enter your height in kg :"));

let bmi=weight/(height*height);
let category;

if(bmi<18.5){
    category="Underweight";
}

else if(bmi<25){
    category="Normal";
}

else if(bmi<30){
    category="overweight";
}

else{
    category="obese";
}

console.log("=====BMI CALCULATOR");
console.log(`Weight   :${weight} kg`);
console.log(`height   :${height}m`);
console.log(`BMI      : ${bmi.toFixed(2)}`);
console.log(`Category : ${category}`);


let price = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));

let subtotal = price * quantity;

let gst = (subtotal * 0.18);

let finalBill = subtotal + gst;

console.log("===== SHOPPING CART BILL =====");
console.log(`Product Price : ₹${price}`);
console.log(`Quantity      : ${quantity}`);
console.log(`Subtotal      : ₹${subtotal}`);
console.log(`GST (18%)     : ₹${gst.toFixed(2)}`);
console.log(`Final Bill    : ₹${finalBill.toFixed(2)}`);


let text= prompt("enter the string :");
let searchword = prompt("enter a word to search :");
let wordlength = text.length;
let uppercaseText= text.toUpperCase();
let lowerCaseText = text.toLocaleLowerCase()
let wordExists = text.includes(searchword);
console.log("===== STRING ANALYZER =====");
console.log(`Original String   : ${text}`);
console.log(`Total Characters  : ${wordlength}`);
console.log(`Uppercase Version : ${uppercaseText}`);
console.log(`Lowercase Version : ${lowerCaseText}`);
console.log(`Character Count   : ${wordlength}`);
console.log(`Word Exists       : ${wordExists}`);

let number = Number(prompt("Enter a number:"));

// Positive, Negative, or Zero
if (number > 0) {
    console.log("The number is Positive");
} 
else if (number < 0) {
    console.log("The number is Negative");
} 
else {
    console.log("The number is Zero");
}

// Even or Odd
if (number % 2 === 0) {
    console.log("The number is Even");
} 
else {
    console.log("The number is Odd");
}

let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

if (num1 > num2) {
    console.log(`${num1} is larger than ${num2}`);
} else if (num2 > num1) {
    console.log(`Largest Number: ${num2}`);
} else {
    console.log("Both numbers are equal");
}

let totalClasses = Number(prompt("Enter Total Classes:"));
let attendedClasses = Number(prompt("Enter Attended Classes:"));

let attendancePercentage =
    (attendedClasses / totalClasses) * 100;

let eligibility;

if (attendancePercentage >= 75) {
    eligibility = "Eligible for Exam";
} else {
    eligibility = "Not Eligible for Exam";
}

console.log("===== ATTENDANCE REPORT =====");
console.log(`Total Classes      : ${totalClasses}`);
console.log(`Attended Classes   : ${attendedClasses}`);
console.log(`Attendance %       : ${attendancePercentage.toFixed(2)}%`);
console.log(`Exam Eligibility   : ${eligibility}`);


let age = Number(prompt("Enter your age:"));

let category;

if (age >= 0 && age <= 12) {
    category = "Child";
}
else if (age >= 13 && age <= 19) {
    category = "Teenager";
}
else if (age >= 20 && age <= 59) {
    category = "Adult";
}
else if (age >= 60) {
    category = "Senior Citizen";
}
else {
    category = "Invalid Age";
}

console.log("===== AGE CLASSIFICATION =====");
console.log(`Age      : ${age}`);
console.log(`Category : ${category}`);
let number = Number(prompt("Enter a number:"));

console.log(`Multiplication Table of ${number}`);

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}


console.log("Numbers from 1 to 100");

for (let i = 1; i <= 100; i++) {
    console.log(i);
}*/