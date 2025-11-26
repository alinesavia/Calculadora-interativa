const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
const toggle = document.querySelector('.theme-toggle');
const body = document.body;

let currentInput = '';
let resultDisplayed = false;

// Função segura para calcular o resultado, substituindo o eval()
function calculate(expression) {
    // Substitui os caracteres de multiplicação e divisão pelos operadores padrão do JS
    const sanitizedExpression = expression.replace('×', '*').replace('÷', '/');
    // Usa o construtor Function, que é mais seguro que eval()
    // Ele não tem acesso ao escopo local.
    try {
        return new Function('return ' + sanitizedExpression)();
    } catch (error) {
        console.error("Erro no cálculo:", error);
        return 'Erro';
    }
}

toggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        handleInput(value);
    });
});

function handleInput(value) {
    const operators = ['+', '-', '×', '÷'];
    const isOperator = operators.includes(value);

    if (value === 'C') {
        currentInput = '';
        display.value = '';
        resultDisplayed = false;
    } else if (value === '⌫') {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    } else if (value === '=') {
        if (currentInput) {
            const result = calculate(currentInput);
            display.value = result;
            currentInput = result.toString();
            resultDisplayed = true;
        }
    } else {
        if (resultDisplayed) {
            if (isOperator) {
                // Continua a operação com o resultado anterior
                resultDisplayed = false;
            } else {
                // Inicia um novo cálculo se um número for digitado
                currentInput = '';
                resultDisplayed = false;
            }
        }
        currentInput += value;
        display.value = currentInput;
    }
}

// Adiciona suporte para teclado
document.addEventListener('keydown', (event) => {
    const key = event.key;
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/'];

    if (allowedKeys.includes(key)) {
        event.preventDefault(); // Previne ações padrão do navegador
        // Mapeia '*' para '×' e '/' para '÷'
        const mappedKey = key === '*' ? '×' : key === '/' ? '÷' : key;
        handleInput(mappedKey);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleInput('=');
    } else if (key === 'Backspace') {
        handleInput('⌫');
    } else if (key.toLowerCase() === 'c') {
        handleInput('C');
    }
});