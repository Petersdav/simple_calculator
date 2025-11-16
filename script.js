// Select display and buttons
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const equal = document.getElementById('equal');
const clear = document.getElementById('clear');

// Holds current input (the equation typed)
let currentInput = '';

// ==== BUTTON CLICK FUNCTIONALITY ====
buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Add button's data-value to the input
    currentInput += button.getAttribute('data-value');
    display.value = currentInput;
  });
});

// When "=" button is clicked
equal.addEventListener('click', () => {
  calculate();
});

// When "C" button is clicked (clear)
clear.addEventListener('click', () => {
  clearDisplay();
});

// ==== KEYBOARD SUPPORT FUNCTIONALITY ====

// Listen for keyboard events
document.addEventListener('keydown', (event) => {
  const key = event.key; // The actual key pressed

  // Allow numbers, operators, and decimal
  if (/[\d+\-*/.]/.test(key)) {
    currentInput += key;
    display.value = currentInput;
  }
  // If Enter key is pressed → evaluate expression
  else if (key === 'Enter' || key === '=') {
    event.preventDefault(); // Prevent form submission or page refresh
    calculate();
  }
  // If Backspace key is pressed → delete last character
  else if (key === 'Backspace') {
    currentInput = currentInput.slice(0, -1); // Remove last char
    display.value = currentInput;
  }
  // If Escape key is pressed → clear screen
  else if (key === 'Escape') {
    clearDisplay();
  }
});

// ==== HELPER FUNCTIONS ====

// Evaluate expression
function calculate() {
  try {
    // Evaluate current input using eval()
    const result = eval(currentInput);
    display.value = result;
    currentInput = result.toString(); // Allow chaining new operations
  } catch (error) {
    display.value = 'Error';
    currentInput = '';
  }
}

// Clear everything
function clearDisplay() {
  currentInput = '';
  display.value = '';
}
