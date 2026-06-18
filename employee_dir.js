// Array of employee objects
let employees = [
    { name: "Rahul", department: "IT", salary: 60000 },
    { name: "Anjali", department: "HR", salary: 45000 },
    { name: "Arun", department: "IT", salary: 75000 },
    { name: "Neha", department: "Finance", salary: 85000 }
];

// Search Employee using find()
let employee = employees.find(function(emp) {
    return emp.name === "Arun";
});

console.log("Employee Found:", employee);

// Find all IT employees using filter()
let itEmployees = employees.filter(function(emp) {
    return emp.department === "IT";
});

console.log("IT Employees:", itEmployees);

// Find employees with salary > 70000
let highSalaryEmployees = employees.filter(function(emp) {
    return emp.salary > 70000;
});

console.log("High Salary Employees:", highSalaryEmployees);