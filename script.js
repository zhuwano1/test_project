// 倒计时状态变量
let timeLeft = 60; // 初始60秒
let timerInterval = null;
let isRunning = false;

// DOM元素
const timerDisplay = document.getElementById('timerDisplay');
const startPauseBtn = document.getElementById('startPauseBtn');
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
}

// 开始/暂停切换
function toggleStartPause() {
    if (isRunning) {
        // 暂停倒计时
        clearInterval(timerInterval);
        startPauseBtn.textContent = '继续';
        isRunning = false;
    } else {
        // 开始/继续倒计时
        if (timeLeft <= 0) {
            timeLeft = 60;
            updateDisplay();
        }
        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            // 倒计时结束
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                isRunning = false;
                startPauseBtn.textContent = '开始';
                alert('倒计时结束！');
            }
        }, 1000);
        startPauseBtn.textContent = '暂停';
        isRunning = true;
    }
}

// 复位倒计时
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    isRunning = false;
    startPauseBtn.textContent = '开始';
    updateDisplay();
}

// 事件监听
startPauseBtn.addEventListener('click', toggleStartPause);
resetBtn.addEventListener('click', resetTimer);

// 初始化显示
updateDisplay();