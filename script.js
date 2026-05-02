let total = 0;

const display =  document.getElementById("display");
const numberInputone = document.getElementById("numberInput1")
const numberInputtwo = document.getElementById("numberInput2")
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const mutiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const equalBtn = document.getElementById("equalBtn");
const resetBtn = document.getElementById("resetBtn");

let operator = null;

addBtn.addEventListener("click", function(){
    operator = "+"
});

subtractBtn.addEventListener("click", function(){
    operator = "-"
});

multiplyBtn.addEventListener("click", function(){
    operator = "*"
});

divideBtn.addEventListener("click", function(){
    operator = "/"
});
resetBtn.addEventListener("click", function(){
  total = 0;
  numberInputone.value = "";
  numberInputtwo.value = "";
  display.textContent = total;
});
equalBtn.addEventListener("click", function() {
  let value_one = Number(numberInputone.value);
  let value_two = Number(numberInputtwo.value);

  if (operator === "+") {
    total = value_one + value_two;
  }
  if (operator === "-") {
    total = value_one - value_two;
  }
  if (operator === "*") {
    total = value_one * value_two;
  }
  if (operator === "/") {
    total = value_one / value_two;
  }

  display.textContent = total;

  numberInputone.value = "";
  numberInputtwo.value = "";
});

