class PomodoroTimer {
    constructor() {
        this.timeLeft = 25 * 60; // 25 minutes in seconds
        this.totalTime = 25 * 60;
        this.isRunning = false;
        this.timer = null;
        this.currentMode = 'pomodoro';
        this.completedPomodoros = 0;
        this.totalFocusTime = 0;
        this.currentStreak = 0;
        
        this.initializeElements();
        this.loadStats();
        this.setupEventListeners();
        this.updateDisplay();
    }

    initializeElements() {
        this.timeDisplay = document.getElementById('time');
        this.statusDisplay = document.getElementById('status');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.modeButtons = document.querySelectorAll('.mode-btn');
        this.notification = document.getElementById('notification');
        this.notificationText = document.getElementById('notificationText');
        
        // Stats elements
        this.completedPomodorosDisplay = document.getElementById('completedPomodoros');
        this.totalFocusTimeDisplay = document.getElementById('totalFocusTime');
        this.currentStreakDisplay = document.getElementById('currentStreak');
        
        // Settings elements
        this.autoStartBreaks = document.getElementById('autoStartBreaks');
        this.autoStartPomodoros = document.getElementById('autoStartPomodoros');
        this.soundNotifications = document.getElementById('soundNotifications');
    }

    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startTimer());
        this.pauseBtn.addEventListener('click', () => this.pauseTimer());
        this.resetBtn.addEventListener('click', () => this.resetTimer());
        
        this.modeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.switchMode(btn));
        });

        // Settings event listeners
        this.autoStartBreaks.addEventListener('change', () => this.saveSettings());
        this.autoStartPomodoros.addEventListener('change', () => this.saveSettings());
        this.soundNotifications.addEventListener('change', () => this.saveSettings());
    }

    startTimer() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        this.statusDisplay.textContent = this.getStatusText();
        
        document.querySelector('.timer-card').classList.add('timer-running');
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.completeTimer();
            }
        }, 1000);
    }

    pauseTimer() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.statusDisplay.textContent = 'Paused';
        
        document.querySelector('.timer-card').classList.remove('timer-running');
        
        clearInterval(this.timer);
        this.timer = null;
    }

    resetTimer() {
        this.pauseTimer();
        this.timeLeft = this.totalTime;
        this.updateDisplay();
        this.statusDisplay.textContent = 'Ready to start';
    }

    switchMode(button) {
        // Remove active class from all buttons
        this.modeButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Get new time and mode
        const newTime = parseInt(button.dataset.time) * 60;
        const newMode = button.dataset.mode;
        
        // Reset timer with new time
        this.pauseTimer();
        this.timeLeft = newTime;
        this.totalTime = newTime;
        this.currentMode = newMode;
        
        this.updateDisplay();
        this.statusDisplay.textContent = 'Ready to start';
    }

    completeTimer() {
        this.pauseTimer();
        
        if (this.currentMode === 'pomodoro') {
            this.completedPomodoros++;
            this.totalFocusTime += this.totalTime / 60; // Convert to minutes
            this.updateStats();
            this.saveStats();
            
            this.showNotification('Pomodoro completed! Time for a break.');
            
            // Auto-start break if enabled
            if (this.autoStartBreaks.checked) {
                setTimeout(() => {
                    this.switchToBreak();
                }, 1000);
            }
        } else {
            this.showNotification('Break completed! Ready for next pomodoro.');
            
            // Auto-start pomodoro if enabled
            if (this.autoStartPomodoros.checked) {
                setTimeout(() => {
                    this.switchToPomodoro();
                }, 1000);
            }
        }
    }

    switchToBreak() {
        const shortBreakBtn = document.querySelector('[data-mode="short-break"]');
        shortBreakBtn.click();
        this.startTimer();
    }

    switchToPomodoro() {
        const pomodoroBtn = document.querySelector('[data-mode="pomodoro"]');
        pomodoroBtn.click();
        this.startTimer();
    }

    updateDisplay() {
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    getStatusText() {
        switch (this.currentMode) {
            case 'pomodoro':
                return 'Focus time - Stay productive!';
            case 'short-break':
                return 'Short break - Take a breather!';
            case 'long-break':
                return 'Long break - Relax and recharge!';
            default:
                return 'Ready to start';
        }
    }

    showNotification(message) {
        this.notificationText.textContent = message;
        this.notification.classList.add('show');
        
        // Play sound if enabled
        if (this.soundNotifications.checked) {
            this.playNotificationSound();
        }
        
        // Hide notification after 5 seconds
        setTimeout(() => {
            this.notification.classList.remove('show');
        }, 5000);
    }

    playNotificationSound() {
        // Create a simple notification sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    }

    updateStats() {
        this.completedPomodorosDisplay.textContent = this.completedPomodoros;
        this.totalFocusTimeDisplay.textContent = (this.totalFocusTime / 60).toFixed(1);
        this.currentStreakDisplay.textContent = this.currentStreak;
    }

    saveStats() {
        const stats = {
            completedPomodoros: this.completedPomodoros,
            totalFocusTime: this.totalFocusTime,
            currentStreak: this.currentStreak,
            lastUpdated: new Date().toDateString()
        };
        localStorage.setItem('pomodoroStats', JSON.stringify(stats));
    }

    loadStats() {
        const savedStats = localStorage.getItem('pomodoroStats');
        if (savedStats) {
            const stats = JSON.parse(savedStats);
            const today = new Date().toDateString();
            
            // Only load stats if they're from today
            if (stats.lastUpdated === today) {
                this.completedPomodoros = stats.completedPomodoros || 0;
                this.totalFocusTime = stats.totalFocusTime || 0;
                this.currentStreak = stats.currentStreak || 0;
            }
        }
        this.updateStats();
    }

    saveSettings() {
        const settings = {
            autoStartBreaks: this.autoStartBreaks.checked,
            autoStartPomodoros: this.autoStartPomodoros.checked,
            soundNotifications: this.soundNotifications.checked
        };
        localStorage.setItem('pomodoroSettings', JSON.stringify(settings));
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('pomodoroSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            this.autoStartBreaks.checked = settings.autoStartBreaks !== undefined ? settings.autoStartBreaks : true;
            this.autoStartPomodoros.checked = settings.autoStartPomodoros !== undefined ? settings.autoStartPomodoros : false;
            this.soundNotifications.checked = settings.soundNotifications !== undefined ? settings.soundNotifications : true;
        }
    }
}

// Initialize the timer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const pomodoroTimer = new PomodoroTimer();
    pomodoroTimer.loadSettings();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            if (pomodoroTimer.isRunning) {
                pomodoroTimer.pauseTimer();
            } else {
                pomodoroTimer.startTimer();
            }
        } else if (e.code === 'KeyR') {
            e.preventDefault();
            pomodoroTimer.resetTimer();
        }
    });
    
    // Add service worker for PWA capabilities
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('ServiceWorker registered'))
            .catch(error => console.log('ServiceWorker registration failed'));
    }
});

// Add some additional features
document.addEventListener('DOMContentLoaded', () => {
    // Add focus mode (hide other elements when timer is running)
    const focusModeToggle = document.createElement('button');
    focusModeToggle.innerHTML = '<i class="fas fa-eye"></i> Focus Mode';
    focusModeToggle.className = 'btn btn-secondary';
    focusModeToggle.style.marginTop = '1rem';
    focusModeToggle.addEventListener('click', () => {
        const main = document.querySelector('main');
        const header = document.querySelector('header');
        
        if (main.style.display === 'none') {
            main.style.display = 'grid';
            header.style.display = 'block';
            focusModeToggle.innerHTML = '<i class="fas fa-eye"></i> Focus Mode';
        } else {
            main.style.display = 'none';
            header.style.display = 'none';
            focusModeToggle.innerHTML = '<i class="fas fa-eye-slash"></i> Exit Focus';
        }
    });
    
    document.querySelector('.timer-card').appendChild(focusModeToggle);
}); 