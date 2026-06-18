// Array of product objects
let products = [
    {
        name: "Laptop",
        price: 50000,
        category: "Electronics"
    },
    {
        name: "Shoes",
        price: 2000,
        category: "Fashion"
    },
    {
        name: "Mobile",
        price: 30000,
        category: "Electronics"
    },
    {
        name: "Watch",
        price: 5000,
        category: "Accessories"
    }
];

// Assume first product is both most expensive and cheapest
let mostExpensive = products[0];
let cheapest = products[0];
let totalPrice = 0;

// Traverse the array
for (let product of products) {
    totalPrice += product.price;

    if (product.price > mostExpensive.price) {
        mostExpensive = product;
    }

    if (product.price < cheapest.price) {
        cheapest = product;
    }
}

// Calculate average price
let averagePrice = totalPrice / products.length;

// Display results
console.log("Most Expensive Product:");
console.log("Name =", mostExpensive.name);
console.log("Price =", mostExpensive.price);

console.log("\nCheapest Product:");
console.log("Name =", cheapest.name);
console.log("Price =", cheapest.price);

console.log("\nAverage Price =", averagePrice);