// Products stored as objects
let cart = [
    {
        name: "Laptop",
        price: 50000,
        quantity: 1
    },
    {
        name: "Mouse",
        price: 1000,
        quantity: 2
    },
    {
        name: "Keyboard",
        price: 2000,
        quantity: 1
    }
];

// Calculate Cart Total
function calculateTotal(cart) {
    let total = 0;

    for (let item of cart) {
        total += item.price * item.quantity;
    }

    return total;
}

// Calculate GST (18%)
function calculateGST(total) {
    return total * 0.18;
}

// Calculate Discount (10%)
function calculateDiscount(total) {
    return total * 0.10;
}

// Calculate Final Amount
function calculateFinalAmount(cart) {
    let total = calculateTotal(cart);
    let gst = calculateGST(total);
    let discount = calculateDiscount(total);

    return total + gst - discount;
}

// Display results
let total = calculateTotal(cart);
let gst = calculateGST(total);
let discount = calculateDiscount(total);
let finalAmount = calculateFinalAmount(cart);

console.log("Cart Total =", total);
console.log("GST =", gst);
console.log("Discount =", discount);
console.log("Final Amount =", finalAmount);