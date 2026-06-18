let expenses=[1200,500,1500,700];
let totalex=0;
for(let i=0;i<expenses.length;i++){
    totalex+=expenses[i];

}

let highexp = expenses[0];
let lowexp = expenses[0];

for(let i=1;i<expenses.length;i++){
    if(expenses[i]>highexp){
        highexp=expenses[i];
    }
    if(expenses[i]<lowexp){
        lowexp=expenses[i];

    }
}

let averageExp =totalex/expenses.length;

console.log("Expenses:", expenses);
console.log("Total Expense =", totalex);
console.log("Highest Expense =", highexp);
console.log("Lowest Expense =", lowexp);
console.log("Average Expense =", averageExp);