let foodAmount = Number(prompt("Enter Food Amount:"));

let gst = foodAmount * 0.18;

let serviceCharge = foodAmount * 0.10;

let discount = 0;

if (foodAmount >= 2000) {
    discount = foodAmount * 0.10;
}

let finalBill =
    foodAmount +
    gst +
    serviceCharge -
    discount;

console.log("===== RESTAURANT INVOICE =====");

console.log(`Food Amount     : ₹${foodAmount}`);
console.log(`GST (18%)       : ₹${gst.toFixed(2)}`);
console.log(`Service Charge  : ₹${serviceCharge.toFixed(2)}`);
console.log(`Discount        : ₹${discount.toFixed(2)}`);
console.log("------------------------------");
console.log(`Final Bill      : ₹${finalBill.toFixed(2)}`);