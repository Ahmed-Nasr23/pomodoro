let timerInterval;
let timeLeft;
let isPaused = true;
let currentTime = 'pomodoro';

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            document.getElementById('status').innerText = 'FINISH';
            return;
        }
        timeLeft--;
        updateDisplay();
    }, 1000);
    isPaused = false;
}

function pauseTimer() {
    clearInterval(timerInterval);
    isPaused = true;
}

function toggleTimer() {
    if (isPaused) {
        document.getElementById('status').innerText = 'RUNNING';
        startTimer();
    } else {
        document.getElementById('status').innerText = 'PAUSE';
        pauseTimer();
    }
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('time').innerText = formattedTime;
}

function changeTime(type) {
    pauseTimer();
    currentTime = type;
    if (type === 'short') {
        timeLeft = 5 * 60; 
    } else if (type === 'long') {
        timeLeft = 30 * 60; 
    } else {
        timeLeft = 25 * 60; 
    }
    updateDisplay();
    document.getElementById('status').innerText = 'PAUSE';
}

document.addEventListener('DOMContentLoaded', () => {

    timeLeft = 25 * 60;
    updateDisplay();


    document.getElementById('pomodoro').addEventListener('click', () => {
        changeTime('pomodoro');
    });

    document.getElementById('short-break').addEventListener('click', () => {
        changeTime('short');
    });

    document.getElementById('long-break').addEventListener('click', () => {
        changeTime('long');
    });
});