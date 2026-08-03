const STORAGE_KEY = 'expenses';

const statusBox = document.getElementById('statusMessage');

let form;
let expenseList;
let amountInput;
let categoryInput;
let paymentMethodInput;
let expenses = [];

try {
    init();
} catch (error) {
    showError(`Expense tracker could not start: ${error.message}`);
}

function init() {
    form = requireElement('expenseForm');
    expenseList = requireElement('expenseList');
    amountInput = requireElement('expenseAmount');
    categoryInput = requireElement('expenseCategory');
    paymentMethodInput = requireElement('PaymentMethod');

    expenses = loadExpenses();
    displayExpenses();

    form.addEventListener('submit', handleSubmit);
}

function handleSubmit(e) {
    e.preventDefault();

    let expense;
    try {
        expense = buildExpense();
    } catch (error) {
        showError(error.message);
        return;
    }

    expenses.push(expense);

    try {
        saveExpenses();
    } catch (error) {
        expenses.pop();
        showError(`Could not save the expense: ${error.message}`);
        return;
    }

    clearStatus();
    form.reset();
    displayExpenses();
}

function requireElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Expected an element with id "${id}" in the document`);
    }
    return element;
}

function buildExpense() {
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const paymentMethod = paymentMethodInput.value;

    if (!amountInput.value.trim() || !Number.isFinite(amount) || amount <= 0) {
        throw new Error('Enter an expense amount greater than zero');
    }
    if (!category) {
        throw new Error('Select an expense category');
    }
    if (!paymentMethod) {
        throw new Error('Select a payment method');
    }

    return { amount, category, paymentMethod };
}

function loadExpenses() {
    let raw;
    try {
        raw = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        showError(`Stored expenses are unavailable: ${error.message}`);
        return [];
    }

    if (raw === null) {
        return [];
    }

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch (error) {
        showError('Stored expenses were corrupted and have been ignored');
        return [];
    }

    if (!Array.isArray(parsed)) {
        showError('Stored expenses had an unexpected format and have been ignored');
        return [];
    }

    return parsed.filter(isValidExpense);
}

function isValidExpense(expense) {
    return Boolean(expense)
        && typeof expense === 'object'
        && Number.isFinite(Number(expense.amount))
        && typeof expense.category === 'string'
        && typeof expense.paymentMethod === 'string';
}

function saveExpenses() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function displayExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense, index) => {
        const li = document.createElement('li');
        li.className = "list-group-item ";
        li.appendChild(field('Amount:', expense.amount));
        li.appendChild(document.createTextNode(' | '));
        li.appendChild(field('Category:', expense.category));
        li.appendChild(document.createTextNode(' | '));
        li.appendChild(field('Payment Method:', expense.paymentMethod));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = "btn btn-outline-primary btn-sm float-end";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener('click', function () {
            try {
                deleteExpense(index);
            } catch (error) {
                showError(`Could not delete the expense: ${error.message}`);
            }
        });
        li.appendChild(deleteBtn);

        const editBtn = document.createElement('button');
        editBtn.className = "btn btn-outline-primary btn-sm float-end me-2";
        editBtn.textContent = "Edit";
        editBtn.addEventListener('click', function () {
            try {
                editExpense(index);
            } catch (error) {
                showError(`Could not edit the expense: ${error.message}`);
            }
        });
        li.appendChild(editBtn);

        expenseList.appendChild(li);
    });
}

function field(label, value) {
    const span = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = label;
    span.appendChild(strong);
    span.appendChild(document.createTextNode(` ${value}`));
    return span;
}

function deleteExpense(index) {
    const [removed] = expenses.splice(index, 1);
    if (removed === undefined) {
        throw new Error(`No expense exists at position ${index}`);
    }

    try {
        saveExpenses();
    } catch (error) {
        expenses.splice(index, 0, removed);
        throw error;
    }

    clearStatus();
    displayExpenses();
}

function editExpense(index) {
    const expense = expenses[index];
    if (!expense) {
        throw new Error(`No expense exists at position ${index}`);
    }

    amountInput.value = expense.amount;
    categoryInput.value = expense.category;
    paymentMethodInput.value = expense.paymentMethod;

    deleteExpense(index);
}

function showError(message) {
    console.error(message);
    if (!statusBox) {
        return;
    }
    statusBox.textContent = message;
    statusBox.classList.remove('d-none');
}

function clearStatus() {
    if (!statusBox) {
        return;
    }
    statusBox.textContent = "";
    statusBox.classList.add('d-none');
}
