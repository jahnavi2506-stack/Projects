const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const addExpenseBtn = document.getElementById("addExpenseBtn");
const expenseList = document.getElementById("expenseList");
const ctx = document.getElementById("expenseChart").getContext("2d");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

addExpenseBtn.addEventListener("click",() => {
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value);
    const category = expenseCategory.value;

    if(name === "" || isNaN(amount) || amount <= 0) {
        alert("please enter valid expense details");
        return;
    }

    const expense = { name,amount,category };
    expenses.push(expense);
    localStorage.setItem("expenses",JSON.stringify(expenses));

    expenseName.value = "";
    expenseAmount.value = "";

    renderExpenses();
    renderChart();
});

function renderExpenses() {
    expenseList.innerHTML = "";
    expenses.forEach((expense,index) => {
        const li = document.createElement("li");
        li.innerHTML = `${expense.name} - ₹${expense.amount} (${expense.category})
        <button class = "delete-btn" onclick = "deleteExpense(${index})">X</button>`;
        expenseList.appendChild(li);
    });
}

function deleteExpense(index) {
    expenses.splice(index,1);
    localStorage.setItem("expenses",JSON.stringify(expenses));
    renderExpenses();
    renderChart();
}

function renderChart() {
    const categoryTotals = {};
    expenses.forEach(expense => {
        categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
     const labels = Object.keys(categoryTotals);
     const data = Object.values(categoryTotals);
     if(window.expenseChart) {
        window.expenseChart.destroy();
     }
     window.expenseChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                label: "Expenses",
                data: data,
                backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#8AFF80"]
            }]
        }
     });
}
 renderExpenses();
 renderChart();