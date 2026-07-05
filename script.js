const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const tipButtons = document.querySelectorAll(".tip-option");
const customTipInput = document.getElementById("custom-tip");
const tipAmountDisplay = document.getElementById("tip-amount");
const totalDisplay = document.getElementById("total");
const resetButton = document.querySelector(".reset-button");

let bill = 0;
let people = 1;
let tipPercent = 0.15; // default 15%

// Update bill
billInput.addEventListener("input", () => {
  bill = parseFloat(billInput.value) || 0;
  calculate();
});

// Update people
peopleInput.addEventListener("input", () => {
  people = parseInt(peopleInput.value) || 1;
  calculate();
});

// Tip button selection (simplified)
tipButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    tipButtons.forEach(btn => btn.classList.remove("active"));
    // Add active class to clicked button
    button.classList.add("active");

    // Get tip percentage directly from button text
    tipPercent = parseInt(button.textContent.replace("%", "")) / 100;

    // Clear custom tip input when a button is clicked
    customTipInput.value = "";

    calculate();
  });
});

// Custom tip
customTipInput.addEventListener("input", () => {
  tipButtons.forEach(btn => btn.classList.remove("active"));
  tipPercent = parseFloat(customTipInput.value) / 100 || 0;
  calculate();
});

// Calculate function
function calculate() {
  if (people <= 0) {
    tipAmountDisplay.textContent = "$0.00";
    totalDisplay.textContent = "$0.00";
    return;
  }

  const tipAmount = (bill * tipPercent) / people;
  const total = (bill * (1 + tipPercent)) / people;

  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
  totalDisplay.textContent = `$${total.toFixed(2)}`;
}

// Reset
resetButton.addEventListener("click", () => {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";
  tipButtons.forEach(btn => btn.classList.remove("active"));
  tipButtons[2].classList.add("active"); // default 15%
  bill = 0;
  people = 1;
  tipPercent = 0.15;
  tipAmountDisplay.textContent = "$0.00";
  totalDisplay.textContent = "$0.00";
});
