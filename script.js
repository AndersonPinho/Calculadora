// ===== ELEMENTOS =====
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const themeSwitch = document.getElementById("themeSwitch");

// ===== ESTADO =====
let currentInput = "";
let history = [];

// ===== EVENTOS DOS BOTÕES =====
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        handleInput(value);
    });
});

// ===== CONTROLE PRINCIPAL =====
function handleInput(value) {

    switch (value) {

        case "C":
            clearDisplay();
            break;

        case "←":
            backspace();
            break;

        case "=":
            calculate();
            break;

        case "↓":
            downloadHistory();
            break;

        default:
            appendValue(value);
            break;
    }

    updateDisplay();
}

// ===== DISPLAY =====
function updateDisplay() {
    display.value = currentInput || "0";
}

// ===== ENTRADA =====
function appendValue(value) {

    const operators = ["+", "-", "*", "/", "%"];
    const lastChar = currentInput.slice(-1);

    // Evita operadores duplicados
    if (operators.includes(value) && operators.includes(lastChar)) {
        return;
    }

    // Evita múltiplos pontos no mesmo número
    if (value === ".") {
        const parts = currentInput.split(/[\+\-\*\/]/);
        const lastNumber = parts[parts.length - 1];
        if (lastNumber.includes(".")) return;
    }

    currentInput += value;
}

// ===== LIMPAR =====
function clearDisplay() {
    currentInput = "";
}

// ===== BACKSPACE =====
function backspace() {
    currentInput = currentInput.slice(0, -1);
}

// ===== CALCULAR =====
function calculate() {
    try {
        if (!currentInput) return;

        let expression = currentInput.replace(/%/g, "/100");

        let result = eval(expression);

        result = Number.isInteger(result)
            ? result
            : parseFloat(result.toFixed(6));

        // Salva no histórico
        history.push(`${currentInput} = ${result}`);

        currentInput = result.toString();

    } catch (error) {
        currentInput = "Erro";
    }
}

// ===== DOWNLOAD =====
function downloadHistory() {
    if (history.length === 0) {
        alert("Nenhuma operação realizada.");
        return;
    }

    const content = history.join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    const now = new Date();
    const filename = `historico_${now.toISOString()}.txt`;

    a.href = url;
    a.download = filename;
    a.click();

    URL.revokeObjectURL(url);
}

// ===== TEMA =====

// Carrega tema salvo
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeSwitch.checked = true;
}

// Alterna tema
themeSwitch.addEventListener("change", () => {
    if (themeSwitch.checked) {
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
    } else {
        document.body.classList.remove("light");
        localStorage.setItem("theme", "dark");
    }
});

// ===== INIT =====
updateDisplay();