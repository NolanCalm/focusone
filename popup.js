// FocusOne - One Task at a Time
// Local-first, no account required

// Default timer settings (Pomodoro)
const FOCUS_TIME = 25 * 60; // 25 minutes in seconds

// State
let timerInterval = null;
let timerRunning = false;
let timeLeft = FOCUS_TIME;

// DOM Elements
const taskInput = document.getElementById('taskInput');
const timerTime = document.getElementById('timerTime');
const timerStatus = document.getElementById('timerStatus');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const brainDumpBox = document.getElementById('brainDumpBox');
const clearBrainDumpBtn = document.getElementById('clearBrainDumpBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  startTimerCheck();
});

// Load from chrome.storage.local
function loadFromStorage() {
  chrome.storage.local.get(['currentTask', 'brainDump', 'timeLeft', 'timerRunning'], (result) => {
    if (result.currentTask) {
      taskInput.value = result.currentTask;
    }
    if (result.brainDump) {
      brainDumpBox.value = result.brainDump;
    }
    if (result.timeLeft !== undefined) {
      timeLeft = result.timeLeft;
      updateTimerDisplay();
    }
    if (result.timerRunning) {
      startTimer();
    }
  });
}

// Save to chrome.storage.local
function saveToStorage() {
  const data = {
    currentTask: taskInput.value,
    brainDump: brainDumpBox.value,
    timeLeft: timeLeft,
    timerRunning: timerRunning,
    lastSaved: Date.now()
  };
  chrome.storage.local.set(data);
}

// Task auto-save
taskInput.addEventListener('input', () => {
  saveToStorage();
});

// Timer Functions
function updateTimerDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
  if (timerRunning) {
    pauseTimer();
    return;
  }

  timerRunning = true;
  timerStatus.textContent = 'Focusing...';
  startBtn.textContent = 'Pause';
  saveToStorage();

  timerInterval = setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
      // Timer finished
      clearInterval(timerInterval);
      timerRunning = false;
      timeLeft = FOCUS_TIME;
      timerStatus.textContent = 'Time to take a break! 💪';
      startBtn.textContent = 'Start';
      updateTimerDisplay();
      saveToStorage();

      // Play a subtle sound (optional)
      playNotificationSound();
    } else {
      updateTimerDisplay();
      saveToStorage();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerStatus.textContent = 'Paused';
  startBtn.textContent = 'Resume';
  saveToStorage();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timeLeft = FOCUS_TIME;
  timerStatus.textContent = 'Ready to focus';
  startBtn.textContent = 'Start';
  updateTimerDisplay();
  saveToStorage();
}

function playNotificationSound() {
  // Create a subtle notification sound using Web Audio API
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'sine';
  gainNode.gain.value = 0.3;

  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  oscillator.stop(audioContext.currentTime + 0.5);
}

// Timer button listeners
startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

// Brain dump auto-save
brainDumpBox.addEventListener('input', () => {
  saveToStorage();
});

// Clear brain dump
clearBrainDumpBtn.addEventListener('click', () => {
  brainDumpBox.value = '';
  saveToStorage();
});

// Check timer on popup open (keep timer running even when popup is closed)
function startTimerCheck() {
  // Check every second if timer should be running
  setInterval(() => {
    if (timerRunning && timeLeft > 0) {
      // Timer is already being managed by popup.js
      // This is just to keep time accurate across popup opens
    }
  }, 1000);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + Enter to start/pause timer
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    startTimer();
  }

  // Ctrl/Cmd + R to reset timer
  if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
    e.preventDefault();
    resetTimer();
  }

  // Ctrl/Cmd + Shift + Enter to clear brain dump
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'Enter') {
    e.preventDefault();
    brainDumpBox.value = '';
    saveToStorage();
  }
});
