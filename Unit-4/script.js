const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");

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
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

function calculate(operation) {
    const n1 = parseFloat(num1Input.value);
    const n2 = parseFloat(num2Input.value);

    if (isNaN(n1) || isNaN(n2)) {
        resultBox.textContent = "Result: Please enter valid numbers in both fields!";
        return;
    }

    const output = operation(n1, n2);
    resultBox.textContent = "Result: " + output;
}

document.getElementById("btnAdd").addEventListener("click", function () {
    calculate(add);
});

document.getElementById("btnSub").addEventListener("click", function () {
    calculate(subtract);
});

document.getElementById("btnMul").addEventListener("click", function () {
    calculate(multiply);
});

document.getElementById("btnDiv").addEventListener("click", function () {
    calculate(divide);
});