let budget = Number(prompt("Enter Monthly Budget:"));
let dailyDataUsage = Number(prompt("Enter Daily Data Usage (GB):"));

let plan;

if (dailyDataUsage <= 1 && budget >= 199) {
    plan = "Basic Plan";
}
else if (dailyDataUsage <= 2 && budget >= 399) {
    plan = "Standard Plan";
}
else if (dailyDataUsage > 2 && budget >= 699) {
    plan = "Premium Plan";
}
else {
    plan = "No Suitable Plan Available Within Budget";
}

console.log("===== MOBILE RECHARGE RECOMMENDATION =====");
console.log(`Monthly Budget   : ₹${budget}`);
console.log(`Daily Data Usage : ${dailyDataUsage} GB`);
console.log(`Recommended Plan : ${plan}`);