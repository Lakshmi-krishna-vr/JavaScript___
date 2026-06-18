// Array to store students
let students = [];

// Function to add a student
function addStudent(id, name, course, attendance, marks) {
    students.push({
        id: id,
        name: name,
        course: course,
        attendance: attendance,
        marks: marks
    });

    console.log("Student added successfully.");
}

// Function to search a student
function searchStudent(id) {
    let student = students.find(function(student) {
        return student.id === id;
    });

    if (student) {
        console.log("Student Found:");
        console.log(student);
    } else {
        console.log("Student not found.");
    }
}

// Function to generate report
function generateReport(id) {
    let student = students.find(function(student) {
        return student.id === id;
    });

    if (!student) {
        console.log("Student not found.");
        return;
    }

    let total = student.marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    let percentage = total / student.marks.length;

    console.log("----- Student Report -----");
    console.log(`ID = ${student.id}`);
    console.log(`Name = ${student.name}`);
    console.log(`Course = ${student.course}`);
    console.log(`Attendance = ${student.attendance}%`);
    console.log(`Total Marks = ${total}`);
    console.log(`Percentage = ${percentage}`);
}

// Simulate user choice
let choice = 1;

// Menu
console.log("1. Add Student");
console.log("2. Search Student");
console.log("3. Generate Report");
console.log("4. Exit");

// Perform action based on choice
switch (choice) {

    case 1:
        addStudent(101, "Rahul", "CSE", 85, [90, 80, 85, 88, 92]);
        break;

    case 2:
        searchStudent(101);
        break;

    case 3:
        generateReport(101);
        break;

    case 4:
        console.log("Exiting...");
        break;

    default:
        console.log("Invalid choice.");
}