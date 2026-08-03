const STORAGE_KEY = 'expenses';

const form = document.getElementById('expenseForm');
const expenseList = document.getElementById('expenseList');

const fields = {
    amount: document.getElementById('expenseAmount'),
    category: document.getElementById('expenseCategory'),
    paymentMethod: document.getElementById('PaymentMethod')
};

const labels = {
    amount: 'Amount',
    category: 'Category',
    paymentMethod: 'Payment Method'
};

let expenses = loadExpenses();

displayExpenses();

form.addEventListener('submit', function (e) {
    e.preventDefault();
    expenses.push(readForm());
    saveExpenses();
    form.reset();

    displayExpenses();
});

function loadExpenses() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveExpenses() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function readForm() {
    const expense = {};
    Object.keys(fields).forEach((key) => {
        expense[key] = fields[key].value;
    });
    return expense;
}

function fillForm(expense) {
    Object.keys(fields).forEach((key) => {
        fields[key].value = expense[key];
    });
}

function createActionButton(text, extraClasses, onClick) {
    const button = document.createElement('button');
    button.className = `btn btn-outline-primary btn-sm float-end${extraClasses ? ` ${extraClasses}` : ''}`;
    button.textContent = text;
    button.addEventListener('click', onClick);
    return button;
}

function formatExpense(expense) {
    return Object.keys(labels)
        .map((key) => `<span><strong>${labels[key]}:</strong> ${expense[key]}</span>`)
        .join(' | ');
}

function displayExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.className = "list-group-item";
        li.innerHTML = formatExpense(expense);

        li.appendChild(createActionButton("Delete", "", () => deleteExpense(index)));
        li.appendChild(createActionButton("Edit", "me-2", () => editExpense(index)));

        expenseList.appendChild(li);
    });
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    displayExpenses();
}

function editExpense(index) {
    fillForm(expenses[index]);
    deleteExpense(index);
}
