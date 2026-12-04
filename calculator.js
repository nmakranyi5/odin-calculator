function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if(b === 0) {
        throw new Error("What you doin my g? Can't divide by zero!");
    }
    return a / b;
}

function operate(a, b, operator) {
    switch(operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            throw new Error("Invalid operator");
    }
}

function updateDisplay(value) {
    const display = document.getElementById('display');
    display.textContent = value;
}

const numberButtons = document.querySelectorAll('.number-button');

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        updateDisplay(value);
    });
});

function startCalculator(){
    const num1 = 0;
    const num2 = 0;
    const operator = '+';
    return operate(num1, num2, operator);
}

startCalculator();