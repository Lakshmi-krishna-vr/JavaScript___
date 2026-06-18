let n = Number(prompt("Enter the number of products:"));
let prices = [];

for (let i = 0; i < n; i++) {
    prices.push(Number(prompt("Enter price " + (i + 1))));
}

let highestPrice = Math.max(...prices);
let lowestPrice = Math.min(...prices);

let total = 0;
for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

let averagePrice = total / prices.length;

console.log("Product Prices =", prices);
console.log("Highest Price =", highestPrice);
console.log("Lowest Price =", lowestPrice);
console.log("Average Price =", averagePrice);