# Pomodoro Timer

A beautiful, modern Pomodoro timer that runs in your browser. Built with vanilla HTML, CSS, and JavaScript.

## Features

### 🎯 Core Timer Features
- **25-minute Pomodoro sessions** for focused work
- **5-minute short breaks** for quick rest
- **15-minute long breaks** for extended relaxation
- **Auto-start options** for seamless transitions
- **Sound notifications** when sessions complete

### 📊 Progress Tracking
- **Completed Pomodoros** counter
- **Total focus time** in hours
- **Daily statistics** that persist across sessions
- **Progress visualization** with animated progress bar

### 🎨 Beautiful UI
- **Modern gradient design** with smooth animations
- **Responsive layout** that works on all devices
- **Focus mode** to minimize distractions
- **Keyboard shortcuts** for quick control

### ⚙️ Customizable Settings
- **Auto-start breaks** after Pomodoro completion
- **Auto-start Pomodoros** after break completion
- **Sound notifications** toggle
- **Settings persistence** across browser sessions

## How to Use

### Getting Started
1. Open `index.html` in your web browser
2. The timer will start with a 25-minute Pomodoro session
3. Click "Start" to begin your focused work session

### Timer Controls
- **Start/Pause**: Click the Start/Pause button or press **Spacebar**
- **Reset**: Click Reset or press **R** to reset the current session
- **Mode Switch**: Click on Pomodoro, Short Break, or Long Break to switch modes

### Keyboard Shortcuts
- **Spacebar**: Start/Pause timer
- **R**: Reset timer

### Focus Mode
Click the "Focus Mode" button to hide all other elements and focus solely on the timer. Perfect for distraction-free work sessions.

## Pomodoro Technique

The Pomodoro Technique is a time management method developed by Francesco Cirillo in the late 1980s. It uses a timer to break work into intervals, traditionally 25 minutes in length, separated by short breaks.

### Basic Workflow
1. **Choose a task** to work on
2. **Set the timer** for 25 minutes (one Pomodoro)
3. **Work on the task** until the timer rings
4. **Take a short break** (5 minutes)
5. **After 4 Pomodoros**, take a longer break (15-30 minutes)

## File Structure

```
pomodoro/
├── index.html          # Main HTML structure
├── styles.css          # Beautiful CSS styling
├── script.js           # Timer functionality
└── README.md          # This file
```

## Browser Compatibility

This Pomodoro timer works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Local Storage

The app uses browser local storage to save:
- **Daily statistics** (completed Pomodoros, focus time)
- **User settings** (auto-start preferences, sound settings)

Your data stays private and is stored locally in your browser.

## Features in Detail

### Timer Modes
- **Pomodoro (25 min)**: Focused work time
- **Short Break (5 min)**: Quick rest between Pomodoros
- **Long Break (15 min)**: Extended rest after 4 Pomodoros

### Notifications
- **Visual notifications** appear when sessions complete
- **Sound notifications** (if enabled) play a gentle tone
- **Browser notifications** (if permitted) for background alerts

### Statistics Tracking
- **Real-time updates** of completed sessions
- **Focus time calculation** in hours
- **Daily reset** of statistics
- **Persistent storage** across browser sessions

## Customization

You can easily customize the timer by modifying the JavaScript file:
- Change default session lengths
- Add new timer modes
- Modify notification sounds
- Adjust auto-start behavior

## Future Enhancements

Potential features for future versions:
- Task list integration
- Weekly/monthly statistics
- Custom session lengths
- Multiple timer themes
- Export statistics
- Mobile app version

## License

This project is open source and available under the MIT License.

---

**Happy focusing! 🍅⏰** 