// 倒计时状态变量
let timeLeft = 60;
let timerInterval = null;
let isRunning = false;

// DOM元素
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

// 格式化时间为 MM:SS 格式
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// 更新显示
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
    // 最后10秒添加警告闪烁样式
    if (timeLeft <= 10 && timeLeft > 0) {
        timerDisplay.classList.add('warning');
    } else {
        timerDisplay.classList.remove('warning');
    }
}

// 开始倒计时
function startTimer() {
    if (isRunning) return;
    if (timeLeft <= 0) {
        resetTimer();
    }

    isRunning = true;
    startBtn.disabled = true;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            isRunning = false;
            startBtn.disabled = false;
            timerDisplay.classList.remove('warning');
            alert('倒计时结束！');
        }
    }, 1000);
}

// 复位倒计时
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 60;
    isRunning = false;
    startBtn.disabled = false;
    timerDisplay.classList.remove('warning');
    updateDisplay();
}

// 事件监听
startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);

// 初始化显示
updateDisplay();
