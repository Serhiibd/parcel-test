import { increment, decrement, getValue } from "./counter.js";

const valueEl = document.querySelector("#value");
const incBtn = document.querySelector("#increment");
const decBtn = document.querySelector("#decrement");

valueEl.textContent = getValue();

incBtn.addEventListener("click", () => {
  valueEl.textContent = increment();
});

decBtn.addEventListener("click", () => {
  valueEl.textContent = decrement();
});
