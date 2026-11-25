const form = document.getElementById("calculatorForm");
const inputOne = document.getElementById("inputOne");
const inputTwo = document.getElementById("inputTwo");
const output = document.getElementById("output");
const operationButtons = document.querySelectorAll(".operation-button");

let selectedOperator = "";

operationButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedOperator = button.dataset.operator;

        operationButtons.forEach((operationButton) => {
            const isSelected = operationButton === button;
            operationButton.setAttribute("aria-pressed", String(isSelected));
        });

        output.textContent = "Now enter your numbers and calculate.";
    });
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!selectedOperator) {
        output.textContent = "Choose an operation first.";
        operationButtons[0].focus();
        return;
    }

    if (!form.reportValidity()) {
        return;
    }

    const firstNumber = Number(inputOne.value);
    const secondNumber = Number(inputTwo.value);

    if (selectedOperator === "/" && secondNumber === 0) {
        output.textContent = "You can't divide by zero. Try another number.";
        inputTwo.focus();
        return;
    }

    let result;
    switch (selectedOperator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            result = firstNumber / secondNumber;
            break;
        default:
            output.textContent = "Choose a valid operation to continue.";
            return;
    }

    output.textContent = `The answer is ${result}.`;
});
