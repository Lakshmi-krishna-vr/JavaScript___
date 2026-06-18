// Monthly sales data
let sales = [50000, 60000, 55000, 70000, 65000, 80000];

// Highest and Lowest Sale
let highestSale = sales[0];
let lowestSale = sales[0];
let totalSales = 0;

for (let sale of sales) {
    totalSales += sale;

    if (sale > highestSale) {
        highestSale = sale;
    }

    if (sale < lowestSale) {
        lowestSale = sale;
    }
}

// Average Sale
let averageSale = totalSales / sales.length;

// Growth Analysis
let growth = sales[sales.length - 1] - sales[0];

// Display Results
console.log("Highest Sale =", highestSale);
console.log("Lowest Sale =", lowestSale);
console.log("Average Sale =", averageSale);

if (growth > 0) {
    console.log("Sales Growth = Positive");
} else if (growth < 0) {
    console.log("Sales Growth = Negative");
} else {
    console.log("Sales Growth = No Change");
}