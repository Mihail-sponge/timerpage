let arr = [5, 10, 15, 20]

setTimeout(() => {
    const filterarr = arr.filter(Number => Number > 10);
    console.log(filterarr);
}, 2000);
///

let currentValue = 0;
let intervalId = null;

const counterDisplay = document.getElementById('counterValue');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

function updateDisplay() {
    counterDisplay.textContent = currentValue;
    
    if (currentValue >= 10 && intervalId !== null) {
        stopCounter();
    }
}

function incrementCounter() {
    if (currentValue < 10) {
        currentValue++;
        updateDisplay();
    }
}

function startCounter() {
    if (intervalId !== null || currentValue >= 10) {
        return;
    }
    
    intervalId = setInterval(incrementCounter, 1000);
}

function stopCounter() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

startBtn.addEventListener('click', startCounter);
stopBtn.addEventListener('click', stopCounter);

updateDisplay();