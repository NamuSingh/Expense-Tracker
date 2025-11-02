const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Add Transaction
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };
    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();
    text.value = '';
    amount.value = '';
});

// Render Transactions
function renderTransactions() {
    list.innerHTML = '';
    let totalIncome = 0, totalExpense = 0;

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const li = document.createElement('li');
        li.classList.add(transaction.amount < 0 ? 'expense' : 'income');
        li.innerHTML = `
            ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount)}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        `;
        list.appendChild(li);

        if (transaction.amount > 0) totalIncome += transaction.amount;
        else totalExpense += Math.abs(transaction.amount);
    });

    income.innerText = `₹${totalIncome}`;
    expense.innerText = `₹${totalExpense}`;
    balance.innerText = `₹${totalIncome - totalExpense}`;
}

// Remove Transaction
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    renderTransactions();
}

// Update Local Storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

renderTransactions();
