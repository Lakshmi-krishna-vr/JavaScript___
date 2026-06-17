// ===============================
// STUDENT INFORMATION & EVALUATION SYSTEM
// ===============================

// STUDENT PROFILE
let studentName = prompt("Enter Student Name:");
let rollNumber = prompt("Enter Roll Number:");
let course = prompt("Enter Course:");
let yearOfStudy = Number(prompt("Enter Year of Study:"));

// ===============================
// ACADEMIC INFORMATION
// ===============================

let subject1 = Number(prompt("Enter Subject 1 Marks:"));
let subject2 = Number(prompt("Enter Subject 2 Marks:"));
let subject3 = Number(prompt("Enter Subject 3 Marks:"));
let subject4 = Number(prompt("Enter Subject 4 Marks:"));
let subject5 = Number(prompt("Enter Subject 5 Marks:"));

let total =
    subject1 +
    subject2 +
    subject3 +
    subject4 +
    subject5;

let average = total / 5;

let percentage = (total / 500) * 100;

// Grade Calculation
let grade;

if (percentage >= 90) {
    grade = "A+";
}
else if (percentage >= 80) {
    grade = "A";
}
else if (percentage >= 70) {
    grade = "B";
}
else if (percentage >= 60) {
    grade = "C";
}
else if (percentage >= 50) {
    grade = "D";
}
else {
    grade = "Fail";
}

// ===============================
// ATTENDANCE INFORMATION
// ===============================

let totalClasses =
    Number(prompt("Enter Total Classes:"));

let attendedClasses =
    Number(prompt("Enter Attended Classes:"));

let attendancePercentage =
    (attendedClasses / totalClasses) * 100;

let examEligibility;

if (attendancePercentage >= 75) {
    examEligibility = "Eligible";
}
else {
    examEligibility = "Not Eligible";
}

// ===============================
// SCHOLARSHIP EVALUATION
// ===============================

let familyIncome =
    Number(prompt("Enter Family Income:"));

let scholarshipStatus;

if (
    percentage >= 75 &&
    attendancePercentage >= 85 &&
    familyIncome < 300000
) {
    scholarshipStatus = "Eligible";
}
else {
    scholarshipStatus = "Not Eligible";
}

// ===============================
// FINAL REPORT
// ===============================

console.log("======================================");
console.log("     STUDENT EVALUATION REPORT");
console.log("======================================");

console.log("\n----- STUDENT PROFILE -----");

console.log(`Name            : ${studentName}`);
console.log(`Roll Number     : ${rollNumber}`);
console.log(`Course          : ${course}`);
console.log(`Year of Study   : ${yearOfStudy}`);

console.log("\n----- ACADEMIC DETAILS -----");

console.log(`Subject 1 Marks : ${subject1}`);
console.log(`Subject 2 Marks : ${subject2}`);
console.log(`Subject 3 Marks : ${subject3}`);
console.log(`Subject 4 Marks : ${subject4}`);
console.log(`Subject 5 Marks : ${subject5}`);

console.log(`Total Marks     : ${total}`);
console.log(`Average Marks   : ${average.toFixed(2)}`);
console.log(`Percentage      : ${percentage.toFixed(2)}%`);
console.log(`Grade           : ${grade}`);

console.log("\n----- ATTENDANCE DETAILS -----");

console.log(`Total Classes       : ${totalClasses}`);
console.log(`Attended Classes    : ${attendedClasses}`);
console.log(`Attendance %        : ${attendancePercentage.toFixed(2)}%`);
console.log(`Exam Eligibility    : ${examEligibility}`);

console.log("\n----- SCHOLARSHIP STATUS -----");

console.log(`Family Income       : ₹${familyIncome}`);
console.log(`Scholarship Status  : ${scholarshipStatus}`);

console.log("\n======================================");
console.log("          END OF REPORT");
console.log("======================================");