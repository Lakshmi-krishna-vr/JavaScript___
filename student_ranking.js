// Array of student objects
let students = [
    { name: "Rahul", marks: 85 },
    { name: "Anjali", marks: 92 },
    { name: "Arun", marks: 78 },
    { name: "Neha", marks: 95 }
];

// Assume first student is highest and lowest
let highestScorer = students[0];
let lowestScorer = students[0];
let totalMarks = 0;

// Traverse the array
for (let student of students) {

    totalMarks += student.marks;

    if (student.marks > highestScorer.marks) {
        highestScorer = student;
    }

    if (student.marks < lowestScorer.marks) {
        lowestScorer = student;
    }
}

// Calculate class average
let classAverage = totalMarks / students.length;

// Display results
console.log("Highest Scorer:", highestScorer);
console.log("Lowest Scorer:", lowestScorer);
console.log("Class Average =", classAverage);