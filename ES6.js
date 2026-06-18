let student = {
    name: "Lakshmi Krishna",
    age: 20,
    course: "B.Tech CSE"
};

console.log(`Name: ${student.name}, Age: ${student.age}, Course: ${student.course}`);


let { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);


let updatedStudent = {
    ...student,
    cgpa: 8.45
};

console.log(updatedStudent);