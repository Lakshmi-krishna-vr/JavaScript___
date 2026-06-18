// Store transactions in an array
let transactions = [5000, -1000, 2000, -500, 3000, -1500];

// Function to calculate total deposits
function calculateDeposits(arr) {
    let totalDeposits = 0;

    for (let amount of arr) {
        if (amount > 0) {
            totalDeposits += amount;
        }
    }

    return totalDeposits;
}

// Function to calculate total withdrawals
function calculateWithdrawals(arr) {
    let totalWithdrawals = 0;

    for (let amount of arr) {
        if (amount < 0) {
            totalWithdrawals += Math.abs(amount);
        }
    }

    return totalWithdrawals;
}

// Function to calculate current balance
function calculateBalance(arr) {
    let balance = 0;

    for (let amount of arr) {
        balance += amount;
    }

    return balance;
}

// Display results
console.log("Total Deposits =", calculateDeposits(transactions));
console.log("Total Withdrawals =", calculateWithdrawals(transactions));
console.log("Current Balance =", calculateBalance(transactions));