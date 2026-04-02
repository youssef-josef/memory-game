const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
let cards = [];
let flippedCards = [];
let matchedCards = [];
let moves = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;

const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('message');
const resetBtn = document.getElementById('resetBtn');

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function initGame() {
    // Create pairs of cards
    let deck = [...emojis, ...emojis];
    cards = shuffleArray(deck);
    
    flippedCards = [];
    matchedCards = [];
    moves = 0;
    movesDisplay.textContent = moves;
    messageDisplay.textContent = '';
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    timer = 0;
    timerDisplay.textContent = '00:00';
    gameStarted = false;
    
    renderBoard();
}

function renderBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < cards.length; i++) {
        const card = document.createElement('div');
        card.className = 'card';
        
        if (matchedCards.includes(i)) {
            card.classList.add('matched');
            card.textContent = cards[i];
        } else if (flippedCards.includes(i)) {
            card.classList.add('flipped');
            card.textContent = cards[i];
        } else {
            card.textContent = '?';
        }
        
        card.addEventListener('click', () => flipCard(i));
        gameBoard.appendChild(card);
    }
}

function flipCard(index) {
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }
    
    if (matchedCards.includes(index)) return;
    if (flippedCards.includes(index)) return;
    if (flippedCards.length === 2) return;
    
    flippedCards.push(index);
    renderBoard();
    
    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (cards[card1] === cards[card2]) {
        matchedCards.push(card1, card2);
        flippedCards = [];
        renderBoard();
        
        if (matchedCards.length === cards.length) {
            endGame(true);
        }
    } else {
        setTimeout(() => {
            flippedCards = [];
            renderBoard();
        }, 1000);
    }
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerDisplay.textContent = ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')};
    }, 1000);
}

function endGame(won) {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    if (won) {
        messageDisplay.textContent = 🎉 Congratulations! You won in ${moves} moves and ${timerDisplay.textContent}! 🎉;
        messageDisplay.style.color = '#10b981';
    }
}

resetBtn.addEventListener('click', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    initGame();
});

initGame();
