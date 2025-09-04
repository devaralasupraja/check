// Select the display input and all buttons
const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

// Variable to store current input
let currentInput = "";

// Loop through all buttons
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      // Clear the display
      currentInput = "";
      display.value = "";
    } 
    // else if (value === "DEL") {
    //   // Delete entire input (but not the result memory)
    //   currentInput = "";
    //   display.value = "";
    // }
    else if (value === "←") {
      // Remove last character
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } 
    else if (value === "=") {
      // Calculate result using eval
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
      } catch {
        display.value = "Error";
        currentInput = "";
      }
    } 
    else {
      // Append the clicked button value
      currentInput += value;
      display.value = currentInput;
    }
  });
});
