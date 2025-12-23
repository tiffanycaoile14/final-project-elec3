let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let isRunning = false;
let intervalId;
let laps = [];

const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startStopBtn = document.querySelector('.start');
const startStopText = document.getElementById('startStopText');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');
const lapsContainer = document.getElementById('lapsContainer');

function updateDisplay() {
    hoursDisplay.textContent = String(hours).padStart(2, '0');
    minutesDisplay.textContent = String(minutes).padStart(2, '0');
    secondsDisplay.textContent = String(seconds).padStart(2, '0');
    millisecondsDisplay.textContent = String(Math.floor(milliseconds / 10)).padStart(2, '0');
}

function formatTime(h, m, s, ms) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(Math.floor(ms / 10)).padStart(2, '0')}`;
}

function recordLap() {
    if (isRunning) {
        const lapTime = formatTime(hours, minutes, seconds, milliseconds);
        laps.push(lapTime);
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `<span class="lap-number">Lap ${laps.length}</span><span class="lap-time">${lapTime}</span>`;
        lapsList.appendChild(lapItem);
        
        lapsContainer.classList.add('active');
        
        // Scroll to bottom of laps list
        lapsList.scrollTop = lapsList.scrollHeight;
    }
}

function startStop() {
    if (isRunning) {
        clearInterval(intervalId);
        startStopText.textContent = 'Resume';
        startStopBtn.style.background = 'linear-gradient(135deg, #ff69b4 0%, #ff1493 100%)';
        lapBtn.disabled = true;
    } else {
        startStopBtn.style.background = 'linear-gradient(135deg, #ffc0cb 0%, #ffb6d9 100%)';
        startStopBtn.style.color = '#ff1493';
        startStopText.textContent = 'Stop';
        lapBtn.disabled = false;
        intervalId = setInterval(() => {
            milliseconds++;
            if (milliseconds >= 1000) {
                milliseconds = 0;
                seconds++;
                if (seconds >= 60) {
                    seconds = 0;
                    minutes++;
                    if (minutes >= 60) {
                        minutes = 0;
                        hours++;
                    }
                }
            }
            updateDisplay();
        }, 10);
    }
    isRunning = !isRunning;
}

function reset() {
    clearInterval(intervalId);
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    isRunning = false;
    startStopText.textContent = 'Start';
    startStopBtn.style.background = 'linear-gradient(135deg, #ff69b4 0%, #ff1493 100%)';
    startStopBtn.style.color = 'white';
    lapBtn.disabled = true;
    laps = [];
    lapsList.innerHTML = '';
    lapsContainer.classList.remove('active');
    updateDisplay();
}

updateDisplay();
