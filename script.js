const form = document.getElementById("transaction-form");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");
const categorySummary = document.getElementById("category-summary");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save to localStorage
function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Update everything on screen
function updateUI() {
    transactionList.innerHTML = "";

    transactions.forEach(transaction => {
        const li = document.createElement("li")
        li.classList.add(transaction.type);
        li.innerHTML = `
            ${transaction.description} - $${transaction.amount}
            (${transaction.category})
            <button onclick="deleteTransaction(${transaction.id})">Delete</button>
        `;
        transactionList.appendChild(li);
    });
    updateBalance();
    updateCategorySummary();
}
// Calculate balance
function updateBalance() {
    let balance = 0;
    transactions.forEach(transaction => {
        if (transaction.type === "income") { balance += transaction.amount; } else { balance -= transaction.amount; }});
    balanceEl.textContent = balance.toFixed(2);
}           

// Category breakdown
function updateCategorySummary() {
    categorySummary.innerHTML = "";
    const totals = {};
    transactions.forEach(transaction => {
        if (transaction.type === "expense") {
            if (!totals[transaction.category]) {
                totals[transaction.category] = 0;
            }
            totals[transaction.category] += transaction.amount;
        }
    });
    for (let category in totals) {
        const li = document.createElement("li");
        li.textContent = `${category}: $${totals[category].toFixed(2)}`;
        categorySummary.appendChild(li);
    }
}
// Add transaction
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    transactions.push({
        id: Date.now(),
        description,
        amount,
        type,
        category
    });
    saveTransactions();
    updateUI();
    form.reset();
    });
// Delete transaction
function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveTransactions();
    updateUI();
}
// Initial load
updateUI();