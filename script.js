let totalIncome = 0;
  let totalExpense = 0;

  function showError(msg) {
    document.getElementById("errorMsg").innerText = msg;
    setTimeout(() => {
      document.getElementById("errorMsg").innerText = "";
    }, 2000);
  }

  function updateUI() {
    document.getElementById("totalIncome").innerText = totalIncome;
    document.getElementById("totalExpense").innerText = totalExpense;
    document.getElementById("balance").innerText = totalIncome - totalExpense;
  }

  function addIncome() {
    let income = document.getElementById("incomeInput").value;

    if (income === "" || income <= 0) {
      showError("Enter valid income!");
      return;
    }

    totalIncome += Number(income);
    document.getElementById("incomeInput").value = "";
    updateUI();
  }

  function addExpense() {
    let name = document.getElementById("expenseName").value.trim();
    let amount = document.getElementById("expenseAmount").value;

    if (name === "" || amount === "" || amount <= 0) {
      showError("Enter valid expense details!");
      return;
    }

    totalExpense += Number(amount);

    // Create list item
    let item = document.createElement("div");
    item.classList.add("item");
    item.innerHTML = `<span>${name}</span><span>₹ ${amount}</span>`;

    document.getElementById("expenseList").appendChild(item);

    // Clear inputs
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    updateUI();
  }