let display = document.getElementById('display');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) {
        return;
    }
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;
    if (['+', '-', '*', '/'].includes(expression[expression.length - 1])) {
        return;
    }
    expression += op;
    updateDisplay();
}

function updateDisplay() {
    display.value = expression;
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        let result = eval(expression);
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    if (event.key >= '0' && event.key <= '9') appendNumber(event.key);
    if (event.key === '.') appendNumber('.');
    if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        event.preventDefault();
        appendOperator(event.key);
    }
    if (event.key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    if (event.key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
    if (event.key === 'Escape') {
        clearDisplay();
    }
});
