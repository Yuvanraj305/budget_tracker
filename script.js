let transactions = [];

function addTransaction(){
    const text = document.getElementById("text").value;
    const amount = document.getElementById("amount").value;
    const type = document.getElementById("type").value;

    if(text === "" || amount === ""){
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        id: Date.now(),
        text,
        amount: Number(amount),
        type
    };

    transactions.push(transaction);
    updateUI();

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
}

function updateUI(){
    const list = document.getElementById("list");
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const li = document.createElement("li");
        li.className = t.type === "income" ? "income-item" : "expense-item";

        li.innerHTML = `
            ${t.text}
            <span>₹${t.amount}</span>
            <span class="delete" onclick="deleteTransaction(${t.id})">✖</span>
        `;

        list.appendChild(li);

        t.type === "income" ? income += t.amount : expense += t.amount;
    });

    document.getElementById("income").innerText = "₹" + income;
    document.getElementById("expense").innerText = "₹" + expense;
    document.getElementById("balance").innerText = "₹" + (income - expense);
}

function deleteTransaction(id){
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
}
