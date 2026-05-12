// SELECT HTML ELEMENTS
const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// TIMER VARIABLES
let seconds = 0;
let minutes = 0;

let timer = null;

// FORMAT TIME FUNCTION
// Adds leading zero
// Example: 1 becomes 01


function formatTime(time) {

  return time < 10
    ? "0" + time
    : time;

}

// UPDATE DISPLAY FUNCTION

function updateDisplay() {

  display.textContent =
    `${formatTime(minutes)}:${formatTime(seconds)}`;

}

// START BUTTON

startBtn.addEventListener("click", () => {

  // Prevent multiple timers
  if (timer !== null) return;

  timer = setInterval(() => {

    seconds++;

    // If seconds reach 60
    if (seconds === 60) {

      seconds = 0;
      minutes++;

    }

    // Update UI
    updateDisplay();

  }, 1000);

});

// STOP BUTTON

stopBtn.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

});


// ===============================
// RESET BUTTON

resetBtn.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

  seconds = 0;
  minutes = 0;

  updateDisplay();

});