var input = document.getElementById("inputResult");

function getValue(value) {
  let lastChar = input.value.slice(-1); 
  let operators = ["*", "/", "+", "-"];

  if (operators.includes(value)) {
    if (operators.includes(lastChar)) {
    
      input.value = input.value.slice(0, -1) + value;
      return;
    }
  }

  
  input.value = input.value + value;
}

function clrAll() {
  input.value = "";
}

function square() {
  input.value = input.value * input.value;
}

function deleteChar() {
  input.value = input.value.slice(0, -1);
}

function equal() {
  input.value = eval(input.value);
}

function fractions() {
  input.value = 1 / input.value;
}