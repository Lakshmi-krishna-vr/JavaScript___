// Array of student objects
let students = [
    {
        rollNo: 101,
        name: "Rahul",
        course: "CSE"
    },
    {
        rollNo: 102,
        name: "Anjali",
        course: "ECE"
    }
];

// Add Student
function addStudent(rollNo, name, course) {
    students.push({
        rollNo: rollNo,
        name: name,
        course: course
    });
}

// Search Student
function searchStudent(rollNo) {
    return students.find(function(student) {
        return student.rollNo === rollNo;
    });
}

// Update Student
function updateStudent(rollNo, newCourse) {
    let student = students.find(function(student) {
        return student.rollNo === rollNo;
    });

    if (student) {
        student.course = newCourse;
    }
}

// Display Students
function displayStudents() {
    console.log(students);
}

// Main
addStudent(103, "Arun", "ME");

console.log("Student Found:");
console.log(searchStudent(102));

updateStudent(101, "AI & DS");

console.log("All Students:");
displayStudents();