let units = Number(prompt("Enter Electricity Units Consumed:"));

let rate;
let energyCharge;

if (units <= 100) {
    rate = 5;
}
else if (units <= 200) {
    rate = 7;
}
else {
    rate = 10;
}

energyCharge = units * rate;

let fixedCharge = 150;

let amountBeforeGST = energyCharge + fixedCharge;

let gst = amountBeforeGST * 0.18;

let finalBill = amountBeforeGST + gst;

console.log("===== ELECTRICITY BILL =====");
console.log(`Units Consumed     : ${units}`);
console.log(`Rate Per Unit      : ₹${rate}`);
console.log(`Energy Charge      : ₹${energyCharge}`);
console.log(`Fixed Charge       : ₹${fixedCharge}`);
console.log(`GST (18%)          : ₹${gst.toFixed(2)}`);
console.log(`Final Bill Amount  : ₹${finalBill.toFixed(2)}`);