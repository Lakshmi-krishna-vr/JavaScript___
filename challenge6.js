let balance = 10000; // Initial Balance

let choice = Number(prompt(
`ATM MENU
1. Balance Inquiry
2. Deposit
3. Withdrawal

Enter your choice:`
));

console.log("===== ATM RECEIPT =====");

if (choice === 1) {

    console.log(`Available Balance: ₹${balance}`);

}
else if (choice === 2) {

    let depositAmount =
        Number(prompt("Enter Deposit Amount:"));

    if (depositAmount <= 0) {

        console.log("Invalid Deposit Amount!");

    } else {

        balance += depositAmount;

        console.log(`Deposit Amount : ₹${depositAmount}`);
        console.log(`Updated Balance: ₹${balance}`);
    }

}
else if (choice === 3) {

    let withdrawAmount =
        Number(prompt("Enter Withdrawal Amount:"));

    if (withdrawAmount <= 0) {

        console.log("Invalid Withdrawal Amount!");

    }
    else if (withdrawAmount > balance) {

        console.log("Insufficient Balance!");

    }
    else {

        balance -= withdrawAmount;

        console.log(`Withdrawal Amount : ₹${withdrawAmount}`);
        console.log(`Remaining Balance : ₹${balance}`);
    }

}
else {

    console.log("Invalid Transaction!");
}