let age = Number(prompt("Enter Age:"));
let gender = prompt("Enter Gender (Male/Female):");
let ticketFare = Number(prompt("Enter Ticket Fare:"));

let discountPercentage = 0;
let category = "Regular Passenger";

if (age < 12) {
    discountPercentage = 50;
    category = "Child";
}
else if (age >= 60) {
    discountPercentage = 40;
    category = "Senior Citizen";
}
else if (gender.toLowerCase() === "female") {
    discountPercentage = 20;
    category = "Female Passenger";
}

let discountAmount =
    (ticketFare * discountPercentage) / 100;

let finalFare =
    ticketFare - discountAmount;

console.log("===== TRAIN TICKET RECEIPT =====");
console.log(`Age                : ${age}`);
console.log(`Gender             : ${gender}`);
console.log(`Category           : ${category}`);
console.log(`Original Fare      : ₹${ticketFare}`);
console.log(`Discount Applied   : ${discountPercentage}%`);
console.log(`Discount Amount    : ₹${discountAmount.toFixed(2)}`);
console.log(`Final Fare         : ₹${finalFare.toFixed(2)}`);