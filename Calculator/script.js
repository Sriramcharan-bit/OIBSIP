
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

const themeToggle = document.getElementById("themeToggle");

const historyList = document.getElementById("historyList");
const historyToggle =
    document.getElementById("historyToggle");

const historyPanel =
    document.querySelector(".history-panel");
const clearHistoryBtn = document.getElementById("clearHistory");

const buttons = document.querySelectorAll(".btn");

let expression = "";
let history = [];

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";

} else {

    themeToggle.textContent = "🌙";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";

    }

});

const savedHistory = localStorage.getItem("calculatorHistory");

if (savedHistory) {

    history = JSON.parse(savedHistory);

    renderHistory();

}

function updateExpression() {

    expressionDisplay.textContent =
        expression || "0";

}

function updateResult(value) {

    resultDisplay.textContent = value;

}

function resetDisplay() {

    expression = "";

    updateExpression();

    updateResult("0");

}

function isOperator(char) {

    return ["+", "-", "*", "/", "%"].includes(char);

}

function lastCharacter() {

    return expression.slice(-1);

}

function saveHistory() {

    localStorage.setItem(
        "calculatorHistory",
        JSON.stringify(history)
    );

}

function renderHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {

        historyList.innerHTML =
            '<p class="empty-history">No calculations yet.</p>';

        return;

    }

    history.forEach((item, index) => {

        const historyItem = document.createElement("div");

        historyItem.className = "history-item";

        historyItem.innerHTML = `
            <div class="history-expression">${item.expression}</div>
            <div class="history-result">${item.result}</div>
        `;

        historyItem.dataset.index = index;

        historyList.appendChild(historyItem);

    });

}

function appendNumber(number) {

    expression += number;

    updateExpression();

}

function appendDecimal() {

    const parts = expression.split(/[+\-*/%]/);
    const currentNumber = parts[parts.length - 1];

    if (!currentNumber.includes(".")) {

        if (
            expression === "" ||
            isOperator(lastCharacter())
        ) {
            expression += "0.";
        } else {
            expression += ".";
        }

        updateExpression();
    }

}

function appendOperator(operator) {

    if (expression === "") return;

    if (isOperator(lastCharacter())) {

        expression =
            expression.slice(0, -1) + operator;

    } else {

        expression += operator;

    }

    updateExpression();

}

function clearCalculator() {

    resetDisplay();

}

function deleteLast() {

    expression = expression.slice(0, -1);

    updateExpression();

}

function toggleSign() {

    if (expression === "") return;

    const match = expression.match(/(-?\d+\.?\d*)$/);

    if (!match) return;

    const number = match[0];

    const start = expression.lastIndexOf(number);

    const changed =
        number.startsWith("-")
            ? number.slice(1)
            : "-" + number;

    expression =
        expression.substring(0, start) +
        changed;

    updateExpression();

}

function calculateResult() {

    if (expression === "") return;

    if (isOperator(lastCharacter())) {

        expression = expression.slice(0, -1);

    }

    try {

        const value = Function(
            `"use strict"; return (${expression})`
        )();

        if (!isFinite(value)) {

            updateResult("Cannot divide by zero");

            return;

        }

        updateResult(value);

        expression = value.toString();

        updateExpression();

    } catch {

        updateResult("Error");

    }

}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if (!isNaN(value)) {

            appendNumber(value);
            return;

        }

        switch (value) {

            case ".":
                appendDecimal();
                break;

            case "+":
            case "-":
            case "*":
            case "/":
            case "%":
                appendOperator(value);
                break;

            case "=":
                calculateResult();
                break;

            case "C":
                clearCalculator();
                break;

            case "DEL":
                deleteLast();
                break;

            case "sign":
                toggleSign();
                break;

        }

    });

});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (!isNaN(key)) {

        appendNumber(key);
        return;

    }

    switch (key) {

        case "+":
        case "-":
        case "*":
        case "/":
        case "%":
            appendOperator(key);
            break;

        case ".":
            appendDecimal();
            break;

        case "Enter":
            event.preventDefault();
            calculateResult();
            break;

        case "Backspace":
            deleteLast();
            break;

        case "Delete":
        case "Escape":
            clearCalculator();
            break;

    }

});

function addToHistory(expressionText, result) {

    history.unshift({
        expression: expressionText,
        result: result
    });
    if (history.length > 10) {
        history.pop();
    }

    saveHistory();
    renderHistory();

}

clearHistoryBtn.addEventListener("click", () => {

    history = [];

    saveHistory();

    renderHistory();

});

// Open / Close history

historyToggle.addEventListener("click", () => {

    historyPanel.classList.toggle("show");

});

historyList.addEventListener("click", (event) => {

    const historyItem = event.target.closest(".history-item");

    if (!historyItem) return;

    const index = historyItem.dataset.index;

    expression = history[index].result.toString();

    updateExpression();

    updateResult(history[index].result);

});

function calculateResult() {

    if (expression === "") return;

    if (isOperator(lastCharacter())) {
        expression = expression.slice(0, -1);
    }

    const originalExpression = expression;

    try {

        const value = Function(
            `"use strict"; return (${expression})`
        )();

        if (!isFinite(value)) {

            updateResult("Cannot divide by zero");

            return;

        }

        updateResult(value);

        addToHistory(originalExpression, value);

        expression = value.toString();

        updateExpression();

    } catch {

        updateResult("Error");

    }

}

updateExpression();

updateResult("0");

renderHistory();