const calculator = document.querySelector("#calculator");
const input = document.querySelector("#input");

calculator.addEventListener("click", (event) => {
  if (
    event.target.tagName !== "BUTTON" ||
    event.target.id === "btn-clear" ||
    event.target.id === "btn-delete" ||
    event.target.id === "btn-equals"
  ) {
    return;
  }
  input.value += event.target.textContent;
});

// Turn off keyboard
input.addEventListener("keydown", (event) => {
  event.preventDefault();
});

// Clear
const btnClear = document.querySelector("#btn-clear");
btnClear.addEventListener("click", () => {
  input.value = "";
  input.focus();
});

// Delete
const btnDelete = document.querySelector("#btn-delete");
btnDelete.addEventListener("click", () => {
  if (!input.value.trim()) return;

  const toArr = input.value.split("");
  toArr.pop();
  const toStr = toArr.join("");
  input.value = toStr;
  input.focus();
});

// Result
const btnEquals = document.querySelector("#btn-equals");
btnEquals.addEventListener("click", () => {
  const result = eval(input.value);
  input.value = result;
});
