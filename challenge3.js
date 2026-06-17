let examScore = Number(prompt("Enter Entrance Exam Score:"));
let academicPercentage = Number(prompt("Enter Academic Percentage:"));

let admissionStatus;

if (examScore >= 90) {
    admissionStatus = "Direct Admission";
}
else if (examScore >= 75) {
    admissionStatus = "Interview Round";
}
else if (examScore >= 50) {
    admissionStatus = "Waitlisted";
}
else {
    admissionStatus = "Rejected";
}

console.log("===== UNIVERSITY ADMISSION REPORT =====");
console.log(`Entrance Exam Score : ${examScore}`);
console.log(`Academic Percentage : ${academicPercentage}%`);
console.log(`Admission Status    : ${admissionStatus}`);