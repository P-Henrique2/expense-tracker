const form = document.getElementById('transaction-form');
const textInput = document.getElementById('text');
const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');
const transactionList = document.getElementById('transaction-list');
const balanceEl = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateDOM() {
  transactionList.innerHTML = '';
  let balance = 0;
  let incomeTotal = 0;
  let expenseTotal = 0;

  transactions.forEach((transaction, index) => {
    const li = document.createElement('li');
    li.classList.add(transaction.type);
    li.innerHTML = `
      ${transaction.text} 
      <span>${transaction.type === 'expense' ? '-' : '+'}$${Math.abs(transaction.amount)}</span>
      <button onclick="removeTransaction(${index})">x</button>
    `;
    transactionList.appendChild(li);

    balance += transaction.type === 'income' ? transaction.amount : -transaction.amount;
    if (transaction.type === 'income') incomeTotal += transaction.amount;
    else expenseTotal += transaction.amount;
  });

  balanceEl.textContent = balance.toFixed(2);
  updateChart(incomeTotal, expenseTotal);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const transaction = {
    text: textInput.value,
    amount: +amountInput.value,
    type: typeSelect.value
  };
  transactions.push(transaction);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  textInput.value = '';
  amountInput.value = '';
  updateDOM();
});

function removeTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem('transactions', JSON.stringify(transactions));
  updateDOM();
}

let ctx = document.getElementById('myChart').getContext('2d');
let myChart = new Chart(ctx, {
  type: 'doughnut',
  data: {
    labels: ['Income', 'Expenses'],
    datasets: [{
      label: 'Amount',
      data: [0, 0],
      backgroundColor: ['#2ecc71', '#e74c3c']
    }]
  },
  options: {
    responsive: true
  }
});

function updateChart(income, expenses) {
  myChart.data.datasets[0].data = [income, expenses];
  myChart.update();
}

updateDOM();