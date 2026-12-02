const transactions = [
    { id: 1, category: "Food", amount: 500, type: "expense" },
    { id: 2, category: "Salary", amount: 15000, type: "income" },
    { id: 3, category: "Transport", amount: 300, type: "expense" },
    { id: 4, category: "Internet", amount: 1000, type: "expense" },
    { id: 5, category: "Freelancing", amount: 5000, type: "income" }
];

// 1. Extract transaction categories
const categories = transactions.map(transaction => transaction.category);

// 2. Get all expenses
const expenses = transactions.filter(transaction => transaction.type == "expense");

// 3. Find the salary transaction
const salary = transactions.find(transaction => transaction.category == "Salary");

// 4. Calculate total income
const totalIncome = transactions
    .filter(transaction => transaction.type == "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

// 5. Calculate total expenses
const totalExpenses = transactions
    .filter(transaction => transaction.type == "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

console.log("Categories:", categories);
console.log("Expenses:", expenses);
console.log("Salary:", salary);
console.log("Total Income:", totalIncome);
console.log("Total Expenses:", totalExpenses);