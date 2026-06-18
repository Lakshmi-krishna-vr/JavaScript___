// Array of students
let students = [];

// Add Student
const addStudent = (id, name, course, attendance, marks) => {
    students.push({
        id,
        name,
        course,
        attendance,
        marks
    });
};

// Search Student
const searchStudent = (id) => {
    return students.find(student => student.id === id);
};

// Calculate Total Marks
const calculateTotalMarks = (student) => {
    return student.marks.reduce((sum, mark) => sum + mark, 0);
};

// Calculate Percentage
const calculatePercentage = (student) => {
    return calculateTotalMarks(student) / student.marks.length;
};

// Generate Grade
const generateGrade = (percentage) => {
    if (percentage >= 90)
        return "A";
    else if (percentage >= 80)
        return "B";
    else if (percentage >= 70)
        return "C";
    else if (percentage >= 60)
        return "D";
    else
        return "F";
};

// Attendance Percentage
const calculateAttendancePercentage = (student) => {
    return student.attendance;
};

// Exam Eligibility
const determineExamEligibility = (attendance) => {
    return attendance >= 75 ? "Eligible" : "Not Eligible";
};

// Display Student Report
const displayStudentReport = (student) => {

    let total = calculateTotalMarks(student);
    let percentage = calculatePercentage(student);
    let grade = generateGrade(percentage);
    let eligibility = determineExamEligibility(student.attendance);

    console.log(`ID : ${student.id}`);
    console.log(`Name : ${student.name}`);
    console.log(`Course : ${student.course}`);
    console.log(`Marks : ${student.marks}`);
    console.log(`Total Marks : ${total}`);
    console.log(`Percentage : ${percentage}`);
    console.log(`Grade : ${grade}`);
    console.log(`Attendance : ${student.attendance}%`);
    console.log(`Exam Eligibility : ${eligibility}`);
};

// Add Students
addStudent(101, "Rahul", "CSE", 85, [90, 85, 88, 92, 87]);
addStudent(102, "Anjali", "ECE", 70, [80, 75, 78, 82, 76]);
addStudent(103, "Arun", "ME", 92, [95, 94, 90, 91, 93]);

// Search Student
let student = searchStudent(101);

// Display Report
displayStudentReport(student);

// filter() : Students eligible for exam
let eligibleStudents = students.filter(
    student => student.attendance >= 75
);

console.log("Eligible Students");
console.log(eligibleStudents);

// map() : Student names
let studentNames = students.map(
    student => student.name
);

console.log("Student Names");
console.log(studentNames);