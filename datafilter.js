// Array of student objects
let students = [
    { name: "Rahul", percentage: 85 },
    { name: "Anjali", percentage: 92 },
    { name: "Arun", percentage: 45 },
    { name: "Neha", percentage: 78 },
    { name: "John", percentage: 48 }
];

// Students above 75%
let above75 = students.filter(function(student) {
    return student.percentage > 75;
});

// Students below 50%
let below50 = students.filter(function(student) {
    return student.percentage < 50;
});

// Students eligible for scholarships (percentage >= 90)
let scholarshipStudents = students.filter(function(student) {
    return student.percentage >= 90;
});

// Display results
console.log("Students above 75%");
console.log(above75);

console.log("Students below 50%");
console.log(below50);

console.log("Scholarship Students");
console.log(scholarshipStudents);