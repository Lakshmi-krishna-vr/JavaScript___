let attendanceScore =
    Number(prompt("Enter Attendance Score:"));

let taskScore =
    Number(prompt("Enter Task Completion Score:"));

let projectScore =
    Number(prompt("Enter Project Score:"));

let performanceScore =
    (attendanceScore * 0.20) +
    (taskScore * 0.30) +
    (projectScore * 0.50);

let rating;

if (performanceScore >= 90) {
    rating = "Outstanding";
}
else if (performanceScore >= 75) {
    rating = "Excellent";
}
else if (performanceScore >= 60) {
    rating = "Good";
}
else {
    rating = "Needs Improvement";
}

console.log("===== PERFORMANCE REPORT =====");
console.log(`Attendance Score : ${attendanceScore}`);
console.log(`Task Score       : ${taskScore}`);
console.log(`Project Score    : ${projectScore}`);
console.log(`Performance Score: ${performanceScore.toFixed(2)}`);
console.log(`Rating           : ${rating}`);