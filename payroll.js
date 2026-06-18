// Employee object
let employee = {
    name: "Rahul",
    basicSalary: 50000,
    hra: 10000,
    allowance: 5000
};

// Function to calculate gross salary
function calculateGrossSalary(emp) {
    return emp.basicSalary + emp.hra + emp.allowance;
}

// Function to calculate deductions (10% of gross salary)
function calculateDeductions(grossSalary) {
    return grossSalary * 0.10;
}

// Function to calculate net salary
function calculateNetSalary(grossSalary, deductions) {
    return grossSalary - deductions;
}

// Generate payroll report
let grossSalary = calculateGrossSalary(employee);
let deductions = calculateDeductions(grossSalary);
let netSalary = calculateNetSalary(grossSalary, deductions);

// Display report
console.log("----- Payroll Report -----");
console.log("Employee Name =", employee.name);
console.log("Basic Salary =", employee.basicSalary);
console.log("HRA =", employee.hra);
console.log("Allowance =", employee.allowance);
console.log("Gross Salary =", grossSalary);
console.log("Deductions =", deductions);
console.log("Net Salary =", netSalary);