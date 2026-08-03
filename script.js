const form = document.getElementById('expenseForm');
const expenseList = document.getElementById('expenseList');

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Other'];
const PAYMENT_METHODS = ['Cash', 'Credit Card', 'Debit Card', 'UPI'];
const MAX_AMOUNT = 1000000000;

let expenses = loadExpenses();

displayExpenses();

function isValidExpense(expense) {
    return expense !== null
        && typeof expense === 'object'
        && typeof expense.amount === 'number'
        && Number.isFinite(expense.amount)
        && expense.amount > 0
        && expense.amount <= MAX_AMOUNT
        && CATEGORIES.includes(expense.category)
        && PAYMENT_METHODS.includes(expense.paymentMethod);
}

function loadExpenses() {
    let stored;
    try {
        stored = JSON.parse(localStorage.getItem('expenses'));
    } catch (err) {
        return [];
    }
    if (!Array.isArray(stored)) {
        return [];
    }
    return stored
        .map(entry => ({
            amount: Number(entry && entry.amount),
            category: entry && entry.category,
            paymentMethod: entry && entry.paymentMethod
        }))
        .filter(isValidExpense);
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const amount = Number(document.getElementById('expenseAmount').value);
    const category = document.getElementById('expenseCategory').value;
    const paymentMethod = document.getElementById('PaymentMethod').value;

    const expense = { amount, category, paymentMethod };
    if (!isValidExpense(expense)) {
        return;
    }
    expenses.push(expense);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    form.reset();

    displayExpenses();
});

function displayExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.className = "list-group-item ";
        appendField(li, 'Amount:', String(expense.amount));
        li.appendChild(document.createTextNode(' | '));
        appendField(li, 'Category:', expense.category);
        li.appendChild(document.createTextNode(' | '));
        appendField(li, 'Payment Method:', expense.paymentMethod);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = "btn btn-outline-primary btn-sm float-end";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener('click', function () {
            deleteExpense(index);
        });
        li.appendChild(deleteBtn);

        const editBtn = document.createElement('button');
        editBtn.className = "btn btn-outline-primary btn-sm float-end me-2";
        editBtn.textContent = "Edit";
        editBtn.addEventListener('click', function () {
            editExpense(index);
        });
        li.appendChild(editBtn);

        expenseList.appendChild(li);
        

    });
}

function appendField(li, label, value) {
    const span = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = label;
    span.appendChild(strong);
    span.appendChild(document.createTextNode(` ${value}`));
    li.appendChild(span);
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    displayExpenses();
}

function editExpense(index) {
    const expense = expenses[index];
    document.getElementById('expenseAmount').value = expense.amount;
    document.getElementById('expenseCategory').value = expense.category;
    document.getElementById('PaymentMethod').value = expense.paymentMethod;

    deleteExpense(index);
}

