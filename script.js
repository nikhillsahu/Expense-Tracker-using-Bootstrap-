const form = document.getElementById('expenseForm');
const expenseList = document.getElementById('expenseList');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

displayExpenses();

form.addEventListener('submit', function (e) {
    e.preventDefault();
    const amount = document.getElementById('expenseAmount').value;
    const category = document.getElementById('expenseCategory').value;
    const paymentMethod = document.getElementById('PaymentMethod').value;

    const expense = { amount, category, paymentMethod };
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
        li.innerHTML = `<span><strong>Amount:</strong>   ${expense.amount}</span> | <span><strong>Category:</strong> ${expense.category}</span> | <span><strong>Payment Method:</strong> ${expense.paymentMethod}</span>`;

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

