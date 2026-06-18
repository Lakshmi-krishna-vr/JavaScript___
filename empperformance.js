// Employee scores
let employee = {
    attendanceScore: 85,
    taskCompletionScore: 90,
    projectScore: 80
};

// Function to calculate weighted score
function calculateWeightedScore(emp) {
    return (
        emp.attendanceScore * 0.2 +
        emp.taskCompletionScore * 0.3 +
        emp.projectScore * 0.5
    );
}

// Function to generate performance rating
function generateRating(score) {
    if (score >= 90) {
        return "Outstanding";
    } else if (score >= 80) {
        return "Excellent";
    } else if (score >= 70) {
        return "Good";
    } else {
        return "Needs Improvement";
    }
}

// Main
let weightedScore = calculateWeightedScore(employee);
let rating = generateRating(weightedScore);

console.log("Weighted Score =", weightedScore);
console.log("Performance =", rating);