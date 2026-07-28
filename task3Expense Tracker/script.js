let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {

    let title = document.getElementById("title").value.trim();
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;

    if (title === "" || amount === "") {
        alert("⚠️ Please fill all fields.");
        return;
    }

    if (Number(amount) <= 0) {
        alert("⚠️ Amount must be greater than 0.");
        return;
    }

    let transaction = {
        id: Date.now(),
        title,
        amount: Number(amount),
        type,
        category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    alert("✅ Transaction Added Successfully!");

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("type").value = "income";
    document.getElementById("category").value = "Food";

    displayTransactions();
}

function displayTransactions() {

    let list = document.getElementById("list");
    list.innerHTML = "";

    let filter = document.getElementById("filter").value;

    transactions.forEach((t, index) => {

        if (
            filter === "all" ||
            (t.type === "expense" && t.category === filter)
        ) {

            let li = document.createElement("li");

            let color = t.type === "income" ? "green" : "red";
            let icon = t.type === "income" ? "💰" : "💸";

            li.innerHTML = `
                <h3 style="color:${color}">
                    ${icon} ${t.title}
                </h3>

                <p><b>💲 Amount:</b> $${t.amount}</p>

                <p><b>📂 Category:</b> ${t.category}</p>

                <p><b>📌 Type:</b> ${t.type}</p>

                <p><b>📅 Date:</b> ${t.date}</p>

                <br>

                <button class="edit" onclick="editTransaction(${index})">
                    ✏️ Edit
                </button>

                <button class="delete" onclick="deleteTransaction(${index})">
                    🗑️ Delete
                </button>
            `;

            list.appendChild(li);
        }

    });

    updateSummary();
}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {

        if (t.type === "income") {
            income += t.amount;
        } else {
            expense += t.amount;
        }

    });

    document.getElementById("income").innerHTML = "$" + income;
    document.getElementById("expense").innerHTML = "$" + expense;
    document.getElementById("balance").innerHTML = "$" + (income - expense);
}

function deleteTransaction(index) {

    if (confirm("🗑️ Are you sure you want to delete this transaction?")) {

        transactions.splice(index, 1);

        localStorage.setItem("transactions", JSON.stringify(transactions));

        displayTransactions();
    }

}

function editTransaction(index) {

    let t = transactions[index];

    let newTitle = prompt("Enter Description", t.title);
    if (newTitle === null) return;

    let newAmount = prompt("Enter Amount", t.amount);
    if (newAmount === null) return;

    let newCategory = prompt("Enter Category", t.category);
    if (newCategory === null) return;

    t.title = newTitle;
    t.amount = Number(newAmount);
    t.category = newCategory;

    localStorage.setItem("transactions", JSON.stringify(transactions));

    alert("✅ Transaction Updated!");

    displayTransactions();
}

displayTransactions();