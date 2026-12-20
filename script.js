const grid = document.getElementById("grid");
const startInput = document.getElementById("startValue");
const endInput = document.getElementById("endValue");
const fizzInput = document.getElementById("fizzValue");
const buzzInput = document.getElementById("buzzValue");
const message = document.getElementById("message");

function clearDivs() {
  grid.innerHTML = "";
  message.innerText = "";
}
function generateDivs() {
  const start = Number(startInput.value);
  const end = Number(endInput.value);
  const fizz = Number(fizzInput.value);
  const buzz = Number(buzzInput.value);

  clearDivs();

  if (start > end) {
    message.innerText = "Starting value must be smaller than or equal to ending value.";
    return;
  }
  if (fizz < 1 || buzz < 1) {
    message.innerText = "Fizz and Buzz values must be 1 or bigger.";
    return;
  }
  if (end - start >= 1000) {
    message.innerText = "Please choose a range of at most 1000 numbers.";
    return;
  }

  for (let i = start; i <= end; i++) {
    const box = document.createElement("div");
    box.id = "myid" + i;

    if (i % fizz === 0 && i % buzz === 0) {
      box.className = "fizzbuzz";
      box.innerText = "FizzBuzz";
    } else if (i % fizz === 0) {
      box.className = "fizz";
      box.innerText = "Fizz";
    } else if (i % buzz === 0) {
      box.className = "buzz";
      box.innerText = "Buzz";
    } else {
      box.className = "number";
      box.innerText = i;
    }

    grid.appendChild(box);
  }
}

document.getElementById("generateBtn").addEventListener("click", generateDivs);
document.getElementById("clearBtn").addEventListener("click", clearDivs);

generateDivs();
