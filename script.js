// Feature 1: Calculator Layout

const display = document.getElementById("display");
let current = "0";

// Feature 2: Show Numbers on Screen
document.querySelectorAll(".keys button").forEach(btn => {
    btn.addEventListener("click", () => {
        pressButton(btn.dataset.value);
    });
});

function pressButton(value) {
    if (value >= "0" && value <= "9") {
        showNumber(value);
    } else if (value == "+" || value == "-" || value == "×" || value == "÷") {
        chooseOperator(value);
    } else if (value == "=") {
        calculate();
    } else if (value == "C") {
        clearAll();
    } else if (value == "⌫") {
        deleteOne();
    } else if (value == ".") {
        addDecimal();
    } else if (value == "%") {
        percent();
    } else if (value == "±") {
        changeSign();
    }
}

function showNumber(num) {
    if (waiting == true) {
        current = num;
        waiting = false;
    } else if (justCalculated == true) {
        current = num;
        justCalculated = false;
    } else if (current == "0") {
        current = num;
    } else {
        current += num;
    }
    updateDisplay();
}

function updateDisplay() {
    display.textContent = current;
}

// Feature 3: Basic Operations
let firstNumber = null;
let op = "";
let waiting = false;

function chooseOperator(operator) {
    if (firstNumber == null) {
        firstNumber = Number(current);
    } else if (op != "" && waiting == false) {
        let result = doMath(firstNumber, Number(current), op);
        if (result == null) {
            return;
        }
        current = String(result);
        firstNumber = result;
        updateDisplay();
    }

    op = operator;
    waiting = true;
    justCalculated = false;
}

function doMath(num1, num2, op) {
    let result = 0;

    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "×":
            result = num1 * num2;
            break;
        case "÷":
            result = num1 / num2;
            break;
    }

    if (!Number.isFinite(result)) {
        display.textContent = "Cannot divide by 0";
        current = "0";
        firstNumber = null;
        waiting = false;
        justCalculated = true;
        return null;
    }

    return roundResult(result);
}

// Feature 4: Equals and Result
let justCalculated = false;

function calculate() {
    if (firstNumber == null || op == "") {
        return;
    }

    let secondNumber = Number(current);

    if (checkDivideByZero(secondNumber) == true) {
        op = "";
        return;
    }

    let result = doMath(firstNumber, secondNumber, op);

    if (result == null) {
        op = "";
        return;
    }

    let text = `${firstNumber} ${op} ${secondNumber} = ${result}`;
    addHistory(text, result);

    current = String(result);
    firstNumber = null;
    op = "";
    waiting = false;
    justCalculated = true;
    updateDisplay();
}

// Feature 5: Clear and Delete
function clearAll() {
    current = "0";
    firstNumber = null;
    op = "";
    waiting = false;
    justCalculated = false;
    updateDisplay();
}

function deleteOne() {
    if (waiting == true || justCalculated == true) {
        return;
    }

    display.textContent = display.textContent.slice(0, -1);
    current = display.textContent;

    if (current == "" || current == "-") {
        current = "0";
    }
    updateDisplay();
}

// Feature 6: Decimal Point
function addDecimal() {
    if (waiting == true || justCalculated == true) {
        current = "0.";
        waiting = false;
        justCalculated = false;
    } else if (!current.includes(".")) {
        current += ".";
    }
    updateDisplay();
}

// Feature 7: Divide by Zero
function checkDivideByZero(secondNumber) {
    if (op === "÷" && secondNumber === 0) {
        display.textContent = "Cannot divide by 0";
        current = "0";
        firstNumber = null;
        waiting = false;
        justCalculated = true;
        return true;
    }
    return false;
}

// Feature 8: Keyboard Support
document.addEventListener("keydown", e => {
    if (e.target.tagName == "INPUT" || e.target.tagName == "SELECT") {
        return;
    }

    if (e.key >= "0" && e.key <= "9") {
        showNumber(e.key);
    } else if (e.key == ".") {
        addDecimal();
    } else if (e.key == "+" || e.key == "-") {
        chooseOperator(e.key);
    } else if (e.key == "*") {
        chooseOperator("×");
    } else if (e.key == "/") {
        chooseOperator("÷");
    } else if (e.key == "Enter" || e.key == "=") {
        e.preventDefault();
        calculate();
    } else if (e.key == "Backspace") {
        deleteOne();
    } else if (e.key == "Escape") {
        clearAll();
    }
});

// Feature 9: Percentage and Sign
function percent() {
    current = String(Number(current) / 100);
    justCalculated = false;
    updateDisplay();
}

function changeSign() {
    current = String(Number(current) * -1);
    justCalculated = false;
    updateDisplay();
}

// Feature 10: Rounding Long Results
function roundResult(result) {
    return parseFloat(result.toFixed(8));
}

// Feature 11: Calculation History
const historyList = document.getElementById("historyList");

function addHistory(text, result) {
    arr.push({ text: text, result: result });
    localStorage.setItem("history", JSON.stringify(arr));

    let emptyMsg = document.getElementById("emptyHistory");
    if (emptyMsg) {
        emptyMsg.remove();
    }

    const li = document.createElement("li");
    li.textContent = text;
    li.dataset.result = result;
    historyList.prepend(li);
}

function renderHistory() {
    historyList.innerHTML = "";

    if (arr.length == 0) {
        const li = document.createElement("li");
        li.id = "emptyHistory";
        li.textContent = "No history yet";
        historyList.appendChild(li);
        return;
    }

    arr.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.text;
        li.dataset.result = item.result;
        historyList.prepend(li);
    });
}

// Feature 12: Reuse from History
historyList.addEventListener("click", e => {
    if (e.target.tagName === "LI" && e.target.dataset.result) {
        current = e.target.dataset.result;
        firstNumber = null;
        op = "";
        waiting = false;
        justCalculated = true;
        updateDisplay();
    }
});

// Feature 13: Save History
let arr = JSON.parse(localStorage.getItem("history")) || [];

// Feature 14: Clear History
function clearHistory() {
    if (confirm("Clear history?")) {
        historyList.innerHTML = "";
        arr = [];
        localStorage.removeItem("history");
        renderHistory();
    }
}

// Feature 15: Unit Converter Tab
function showTab(sectionId, clickedBtn) {
    document.querySelectorAll("section").forEach(section => {
        section.classList.remove("active");
    });
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");
    clickedBtn.classList.add("active");
}

// Feature 16: Live Conversion
const unitInput = document.getElementById("unitInput");
const unitType = document.getElementById("unitType");

function convert() {
    let value = unitInput.value.trim();
    let type = unitType.value;
    let resultBox = document.getElementById("unitResult");
    let errorBox = document.getElementById("unitError");

    if (value == "" || isNaN(Number(value))) {
        showError(unitInput, errorBox, "Please enter a number");
        resultBox.textContent = "Result will show here";
        return;
    }

    let num = Number(value);

    if (num < 0 && type != "c-f" && type != "f-c") {
        showError(unitInput, errorBox, "Please enter a positive number");
        resultBox.textContent = "Result will show here";
        return;
    }

    removeError(unitInput, errorBox);

    let result = 0;
    let text = "";

    if (type == "cm-inch") {
        result = num / 2.54;
        text = `${num} cm = ${result.toFixed(2)} inch`;
    } else if (type == "inch-cm") {
        result = num * 2.54;
        text = `${num} inch = ${result.toFixed(2)} cm`;
    } else if (type == "kg-lb") {
        result = num * 2.20462;
        text = `${num} kg = ${result.toFixed(2)} lb`;
    } else if (type == "lb-kg") {
        result = num / 2.20462;
        text = `${num} lb = ${result.toFixed(2)} kg`;
    } else if (type == "c-f") {
        result = num * 9 / 5 + 32;
        text = `${num} °C = ${result.toFixed(2)} °F`;
    } else if (type == "f-c") {
        result = (num - 32) * 5 / 9;
        text = `${num} °F = ${result.toFixed(2)} °C`;
    }

    resultBox.textContent = text;
}

unitInput.addEventListener("input", convert);
unitType.addEventListener("change", convert);

// Feature 17: Currency Converter
const rates = { EGP: 1, USD: 0.02, EUR: 0.019 };
const currencyInput = document.getElementById("currencyInput");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

Object.keys(rates).forEach(code => {
    let option1 = document.createElement("option");
    option1.value = code;
    option1.textContent = code;
    fromCurrency.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = code;
    option2.textContent = code;
    toCurrency.appendChild(option2);
});

fromCurrency.value = "EGP";
toCurrency.value = "USD";

function convertCurrency() {
    let value = currencyInput.value.trim();
    let from = fromCurrency.value;
    let to = toCurrency.value;
    let resultBox = document.getElementById("currencyResult");
    let errorBox = document.getElementById("currencyError");

    if (value == "" || isNaN(Number(value))) {
        showError(currencyInput, errorBox, "Please enter an amount");
        resultBox.textContent = "Result will show here";
        return;
    }

    let amount = Number(value);

    if (amount < 0) {
        showError(currencyInput, errorBox, "Please enter a positive number");
        resultBox.textContent = "Result will show here";
        return;
    }

    removeError(currencyInput, errorBox);

    let result = amount / rates[from] * rates[to];
    resultBox.textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}

currencyInput.addEventListener("input", convertCurrency);
fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);

// Feature 18: Input Validation
function showError(input, errorBox, message) {
    input.classList.add("error");
    errorBox.textContent = message;
}

function removeError(input, errorBox) {
    input.classList.remove("error");
    errorBox.textContent = "";
}

// Feature 19: Dark / Light Theme
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

if (localStorage.getItem("theme") == "dark") {
    document.body.classList.add("dark");
}

// Feature 20: Responsive Design


// Start
renderHistory();
updateDisplay();
// Note: when page opens, show saved history and display 0.
