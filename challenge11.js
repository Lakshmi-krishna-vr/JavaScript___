let match1 = Number(prompt("Enter Match 1 Runs:"));
let match2 = Number(prompt("Enter Match 2 Runs:"));
let match3 = Number(prompt("Enter Match 3 Runs:"));
let match4 = Number(prompt("Enter Match 4 Runs:"));
let match5 = Number(prompt("Enter Match 5 Runs:"));
let match6 = Number(prompt("Enter Match 6 Runs:"));
let match7 = Number(prompt("Enter Match 7 Runs:"));
let match8 = Number(prompt("Enter Match 8 Runs:"));
let match9 = Number(prompt("Enter Match 9 Runs:"));
let match10 = Number(prompt("Enter Match 10 Runs:"));

// Total Runs
let totalRuns =
    match1 + match2 + match3 + match4 + match5 +
    match6 + match7 + match8 + match9 + match10;

// Average Runs
let averageRuns = totalRuns / 10;

// Highest Score
let highestScore = Math.max(
    match1, match2, match3, match4, match5,
    match6, match7, match8, match9, match10
);

// Lowest Score
let lowestScore = Math.min(
    match1, match2, match3, match4, match5,
    match6, match7, match8, match9, match10
);

console.log("===== CRICKET STATISTICS REPORT =====");
console.log(`Total Runs    : ${totalRuns}`);
console.log(`Average Runs  : ${averageRuns.toFixed(2)}`);
console.log(`Highest Score : ${highestScore}`);
console.log(`Lowest Score  : ${lowestScore}`);