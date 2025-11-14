// ------------------------------------------
// 💸 BudgetBuddy – Simple Modern JavaScript
// ------------------------------------------

// Load existing expenses from localStorage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// 🟢 Function to add a new expense
function addExpense() {
  const name = document.getElementById("expenseName").value.trim();
  const amount = parseFloat(document.getElementById("expenseAmount").value);
  const category = document.getElementById("expenseCategory").value;

  // Validate input
  if (!name || !amount || !category) {
    alert("⚠️ Please fill out all fields before adding an expense!");
    return;
  }

  // Create expense object
  const expense = { name, amount, category };

  // Save to array and localStorage
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  // Clear inputs
  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
  document.getElementById("expenseCategory").value = "";

  // Refresh list
  displayExpenses();
  calculateTotal();
}

// 🟢 Function to display all expenses dynamically
function displayExpenses() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";

  if (expenses.length === 0) {
    list.innerHTML = `<p class="text-gray-500 text-center">No expenses added yet 💭</p>`;
    return;
  }

  expenses.forEach((exp, index) => {
    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center bg-blue-100/60 p-3 rounded-lg shadow-sm hover:shadow-md transition";

    li.innerHTML = `
      <div>
        <span class="font-medium">${exp.category}</span>
        <span class="text-gray-600 text-sm block">${exp.name}</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="font-semibold text-green-700">₹${exp.amount.toFixed(2)}</span>
        <button onclick="deleteExpense(${index})"
                class="text-red-500 hover:text-red-700 font-bold transition">✖</button>
      </div>
    `;
    list.appendChild(li);
  });
}

// 🟢 Function to delete expense
function deleteExpense(index) {
  if (confirm("🗑️ Are you sure you want to delete this expense?")) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
    calculateTotal();
  }
}

// 🟢 Function to calculate total amount
function calculateTotal() {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  document.getElementById("totalAmount").innerText = "₹" + total.toFixed(2);
}

// 🟢 Initialize the app when page loads
document.addEventListener("DOMContentLoaded", () => {
  displayExpenses();
  calculateTotal();
});
