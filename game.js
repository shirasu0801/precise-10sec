const timerElement = document.getElementById('timer');
const hiddenTimerElement = document.getElementById('hiddenTimer');
const statusElement = document.getElementById('status');
const resultElement = document.getElementById('result');
const scoreElement = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let isHidden = false;
let bestScore = Infinity;

// タイマー更新
function updateTimer() {
    if (!isRunning) return;
    
    elapsedTime = (Date.now() - startTime) / 1000;
    
    // 3秒経過後は非表示
    if (elapsedTime >= 3 && !isHidden) {
        isHidden = true;
        timerElement.style.display = 'none';
        hiddenTimerElement.style.display = 'flex';
        statusElement.textContent = 'タイマーが非表示になりました！';
    }
    
    if (!isHidden) {
        timerElement.textContent = elapsedTime.toFixed(2);
    }
}

// ゲーム開始
function startGame() {
    if (isRunning) return;
    
    isRunning = true;
    isHidden = false;
    startTime = Date.now();
    elapsedTime = 0;
    
    timerElement.style.display = 'flex';
    hiddenTimerElement.style.display = 'none';
    timerElement.textContent = '0.00';
    resultElement.textContent = '';
    scoreElement.textContent = '';
    statusElement.textContent = '計測中... スペースキーまたはボタンで停止';
    
    startBtn.disabled = true;
    stopBtn.disabled = false;
    
    timerInterval = setInterval(updateTimer, 10); // 0.01秒単位
}

// ゲーム停止
function stopGame() {
    if (!isRunning) return;
    
    isRunning = false;
    clearInterval(timerInterval);
    
    elapsedTime = (Date.now() - startTime) / 1000;
    const error = Math.abs(elapsedTime - 10.0);
    
    // 結果表示
    timerElement.style.display = 'flex';
    hiddenTimerElement.style.display = 'none';
    timerElement.textContent = elapsedTime.toFixed(2);
    
    let resultText = '';
    let resultClass = '';
    let score = 0;
    
    if (error < 0.01) {
        resultText = '完璧！🎉';
        resultClass = 'perfect';
        score = 10000;
    } else if (error < 0.1) {
        resultText = `素晴らしい！誤差: ${error > 0 ? '+' : ''}${(elapsedTime - 10.0).toFixed(2)}秒`;
        resultClass = 'excellent';
        score = Math.max(0, 10000 - Math.floor(error * 1000));
    } else if (error < 0.5) {
        resultText = `良い！誤差: ${error > 0 ? '+' : ''}${(elapsedTime - 10.0).toFixed(2)}秒`;
        resultClass = 'good';
        score = Math.max(0, 5000 - Math.floor(error * 500));
    } else {
        resultText = `誤差: ${error > 0 ? '+' : ''}${(elapsedTime - 10.0).toFixed(2)}秒`;
        resultClass = 'bad';
        score = Math.max(0, 1000 - Math.floor(error * 100));
    }
    
    resultElement.textContent = resultText;
    resultElement.className = resultClass;
    scoreElement.textContent = `スコア: ${score}点`;
    
    if (error < bestScore) {
        bestScore = error;
    }
    
    statusElement.textContent = `最高記録: 誤差${bestScore.toFixed(2)}秒 | スペースキーまたはボタンで再開始`;
    
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

// ボタンイベント
startBtn.addEventListener('click', startGame);
stopBtn.addEventListener('click', stopGame);

// キーボードイベント
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (!isRunning) {
            startGame();
        } else {
            stopGame();
        }
    }
});

// タッチイベント（モバイル対応）
document.addEventListener('touchstart', (e) => {
    if (!isRunning) {
        startGame();
    } else {
        stopGame();
    }
});
