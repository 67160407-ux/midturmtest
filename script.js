const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button, .operators button');
const historyList = document.getElementById('history-list');

let current = '';
let operator = '';
let previous = '';
let history = [];

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    if (!isNaN(value) || value === '.') {
      current += value;
      display.value = current;
    } else if (['+', '-', '×', '÷'].includes(value)) {
      operator = value;
      previous = current;
      current = '';
    } else if (value === '=') {
      if (previous && current && operator) {
        let result = 0;
        const a = parseFloat(previous);
        const b = parseFloat(current);

        switch (operator) {
          case '+': result = a + b; break;
          case '-': result = a - b; break;
          case '×': result = a * b; break;
          case '÷': result = b !== 0 ? a / b : 'Error'; break;
        }

        display.value = result;
        history.unshift(`${a} ${operator} ${b} = ${result}`);
        updateHistory();
        previous = '';
        current = '';
        operator = '';
      }
    } else if (value === 'AC') {
      current = '';
      previous = '';
      operator = '';
      display.value = '';
    }
  });
});

function updateHistory() {
  historyList.innerHTML = '';
  history.slice(0, 5).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    historyList.appendChild(li);
  });
}
