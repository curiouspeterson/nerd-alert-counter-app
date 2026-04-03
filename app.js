const countNode = document.getElementById("count");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

let count = 0;

function render() {
  countNode.textContent = String(count);
}

incrementButton.addEventListener("click", () => {
  count += 1;
  render();
});

decrementButton.addEventListener("click", () => {
  count -= 1;
  render();
});

resetButton.addEventListener("click", () => {
  count = 0;
  render();
});

render();
