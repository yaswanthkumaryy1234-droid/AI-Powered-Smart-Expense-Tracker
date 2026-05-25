// ---------- DOM Elements ----------
const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const paymentModeInput = document.getElementById("paymentMode");
const budgetInput = document.getElementById("budgetInput");

const totalExpenseEl = document.getElementById("totalExpense");
const budgetValueEl = document.getElementById("budgetValue");
const remainingBudgetEl = document.getElementById("remainingBudget");
const transactionCountEl = document.getElementById("transactionCount");
const warningBox = document.getElementById("warningBox");
const expenseTable = document.getElementById("expenseTable");
const categorySummary = document.getElementById("categorySummary");
const suggestionsEl = document.getElementById("suggestions");
const saveBudgetBtn = document.getElementById("saveBudgetBtn");

// ---------- App State ----------
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = Number(localStorage.getItem("budget")) || 0;
let editingId = null;

// ---------- Default Values ----------
if (dateInput) {
  dateInput.valueAsDate = new Date();
}

if (budgetInput) {
  budgetInput.value = budget || "";
}

// ---------- Category Rules ----------
const CATEGORY_RULES = {
  Food: [
    "food", "lunch", "dinner", "breakfast", "tea", "coffee", "snack",
    "restaurant", "hotel", "canteen", "mess", "zomato", "swiggy",
    "biryani", "meal", "pizza", "burger"
  ],

  Travel: [
    "bus", "cab", "taxi", "auto", "train", "metro", "fuel", "petrol",
    "diesel", "travel", "ticket", "ola", "uber", "rapido", "flight"
  ],

  Shopping: [
    "shopping", "amazon", "flipkart", "myntra", "meesho", "mall",
    "shirt", "dress", "clothes", "shoe", "shoes", "bag", "watch",
    "jeans", "purchase"
  ],

  Bills: [
    "bill", "electricity", "wifi", "internet", "rent", "recharge",
    "mobile", "water", "gas", "maintenance", "emi", "subscription"
  ],

  Health: [
    "doctor", "medicine", "hospital", "health", "clinic", "pharmacy",
    "tablet", "injection", "medical", "checkup"
  ],

  Education: [
    "book", "books", "course", "college", "school", "exam", "fee",
    "fees", "tuition", "notes", "xerox", "print", "pen", "stationery",
    "library"
  ],

  Entertainment: [
    "movie", "netflix", "prime", "hotstar", "game", "games", "party",
    "music", "spotify", "youtube", "concert", "trip", "pvr"
  ]
};

// ---------- Utility Functions ----------
function formatCurrency(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(dateString) {
  if (!dateString) return "-";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function saveBudget() {
  localStorage.setItem("budget", String(budget));
}

function resetForm() {
  form.reset();
  editingId = null;

  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = "Add Expense";
  }
}

// ---------- Local AI Category Prediction ----------
function suggestCategory(text) {
  const value = String(text || "").toLowerCase().trim();

  if (!value) {
    return "";
  }

  for (const [category, keywords] of Object.entries(CATEGORY_RULES)) {
    const matched = keywords.some((keyword) => value.includes(keyword));
    if (matched) {
      return category;
    }
  }

  return "Other";
}

// ---------- Auto Category While Typing ----------
titleInput.addEventListener("input", function () {
  const title = titleInput.value.trim();

  if (!title) {
    categoryInput.value = "";
    return;
  }

  categoryInput.value = suggestCategory(title);
});

// ---------- Save Budget ----------
saveBudgetBtn.addEventListener("click", function () {
  const value = Number(budgetInput.value);

  if (value < 0) {
    alert("Budget cannot be negative.");
    budgetInput.value = budget || "";
    return;
  }

  budget = value || 0;
  saveBudget();
  render();
});

// ---------- Add / Update Expense ----------
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value || suggestCategory(title);
  const date = dateInput.value;
  const paymentMode = paymentModeInput.value;

  if (!title) {
    alert("Please enter an expense title.");
    titleInput.focus();
    return;
  }

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount greater than 0.");
    amountInput.focus();
    return;
  }

  if (!date) {
    alert("Please select a date.");
    dateInput.focus();
    return;
  }

  if (!paymentMode) {
    alert("Please select a payment mode.");
    paymentModeInput.focus();
    return;
  }

  const expenseData = {
    id: editingId || Date.now(),
    title,
    amount,
    category,
    date,
    paymentMode
  };

  if (editingId) {
    expenses = expenses.map((expense) => {
      return expense.id === editingId ? expenseData : expense;
    });
  } else {
    expenses.push(expenseData);
  }

  saveExpenses();
  resetForm();
  render();
});

// ---------- Delete Expense ----------
function deleteExpense(id) {
  const confirmDelete = confirm("Are you sure you want to delete this expense?");

  if (!confirmDelete) {
    return;
  }

  expenses = expenses.filter((expense) => expense.id !== id);
  saveExpenses();

  if (editingId === id) {
    resetForm();
  }

  render();
}

// ---------- Edit Expense ----------
function editExpense(id) {
  const expense = expenses.find((item) => item.id === id);

  if (!expense) {
    return;
  }

  editingId = id;

  titleInput.value = expense.title;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;
  dateInput.value = expense.date;
  paymentModeInput.value = expense.paymentMode;

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.textContent = "Update Expense";
  }

  titleInput.focus();
}

// ---------- Category Totals ----------
function calculateCategoryTotals() {
  return expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});
}

// ---------- Smart Suggestions ----------
function renderSuggestions(categoryTotals, total) {
  const suggestions = [];

  if (expenses.length === 0) {
    suggestions.push("Add your first expense to receive smart saving suggestions.");
  }

  if (!budget) {
    suggestions.push("Set a monthly budget to track remaining balance and spending limits.");
  }

  if (budget && total > budget) {
    suggestions.push(
      `Your spending crossed the budget by ${formatCurrency(total - budget)}. Reduce non-essential expenses.`
    );
  }

  if (budget && total <= budget && total >= budget * 0.85) {
    suggestions.push("You have used more than 85% of your budget. Spend carefully for the rest of the month.");
  }

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0];

  if (topCategory) {
    suggestions.push(
      `Highest spending is in ${topCategory[0]} with ${formatCurrency(topCategory[1])}. Review this category for savings.`
    );
  }

  if ((categoryTotals.Food || 0) > total * 0.35) {
    suggestions.push("Food expenses are high. Try planning meals to reduce daily spending.");
  }

  if ((categoryTotals.Shopping || 0) > total * 0.3) {
    suggestions.push("Shopping is more than 30% of total expenses. Delay optional purchases if possible.");
  }

  if ((categoryTotals.Entertainment || 0) > total * 0.25) {
    suggestions.push("Entertainment spending is high. Limit subscriptions, movies, or outings this month.");
  }

  if ((categoryTotals.Travel || 0) > total * 0.3) {
    suggestions.push("Travel expenses are high. Use public transport or plan trips carefully.");
  }

  if (budget && total < budget * 0.5 && expenses.length > 0) {
    suggestions.push("Good job! You are currently spending within your budget limit.");
  }

  suggestionsEl.innerHTML = suggestions
    .map((suggestion) => `<li>${escapeHtml(suggestion)}</li>`)
    .join("");
}

// ---------- Render Dashboard ----------
function render() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remaining = Math.max(budget - total, 0);
  const categoryTotals = calculateCategoryTotals();

  // Summary Cards
  totalExpenseEl.textContent = formatCurrency(total);
  budgetValueEl.textContent = formatCurrency(budget);
  remainingBudgetEl.textContent = formatCurrency(remaining);
  transactionCountEl.textContent = expenses.length;

  // Warning Box
  if (budget && total > budget) {
    warningBox.textContent = `⚠ Budget exceeded by ${formatCurrency(total - budget)}. Please control non-essential expenses.`;
    warningBox.classList.remove("hidden");
  } else if (budget && total >= budget * 0.85) {
    warningBox.textContent = `⚠ You have used ${Math.round((total / budget) * 100)}% of your monthly budget.`;
    warningBox.classList.remove("hidden");
  } else {
    warningBox.classList.add("hidden");
  }

  // Expense Table
  const sortedExpenses = [...expenses].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  if (sortedExpenses.length === 0) {
    expenseTable.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center;">No expenses added yet.</td>
      </tr>
    `;
  } else {
    expenseTable.innerHTML = sortedExpenses
      .map((expense) => {
        return `
          <tr>
            <td>${formatDate(expense.date)}</td>
            <td>${escapeHtml(expense.title)}</td>
            <td>${escapeHtml(expense.category)}</td>
            <td>${escapeHtml(expense.paymentMode)}</td>
            <td>${formatCurrency(expense.amount)}</td>
            <td>
              <button onclick="editExpense(${expense.id})" style="margin-bottom:5px;">
                Edit
              </button>
              <button class="delete-btn" onclick="deleteExpense(${expense.id})">
                Delete
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Category Summary
  const categoryEntries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

  if (categoryEntries.length === 0) {
    categorySummary.innerHTML = `<p>No category data available.</p>`;
  } else {
    categorySummary.innerHTML = categoryEntries
      .map(([category, amount]) => {
        const percentage = total ? Math.round((amount / total) * 100) : 0;

        return `
          <div class="bar-row">
            <div class="bar-label">
              <span>${escapeHtml(category)}</span>
              <span>${formatCurrency(amount)} (${percentage}%)</span>
            </div>
            <div class="bar">
              <div class="bar-fill" style="width:${percentage}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Suggestions
  renderSuggestions(categoryTotals, total);
}

// ---------- Make Functions Available for Buttons ----------
window.deleteExpense = deleteExpense;
window.editExpense = editExpense;

// ---------- Initial Render ----------
render();