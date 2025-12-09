// ----- INITIAL SETUP -----
const boardElement = document.getElementById("board");
const winsEl = document.getElementById("wins");
const drawsEl = document.getElementById("draws");
const lossesEl = document.getElementById("losses");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

function createBoard() {
    boardElement.innerHTML = "";
    board.forEach((val, i) => {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.textContent = val;
        cell.onclick = () => handleMove(i);
        boardElement.appendChild(cell);
    });
}
createBoard();

// ----- PLAYER MOVE -----
function handleMove(index) {
    if (!gameActive || board[index] !== "") return;

    board[index] = "X";
    checkResult();
    createBoard();

    if (gameActive) setTimeout(aiMove, 350);
}

// ----- SIMPLE AI -----
function aiMove() {
    let empty = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
    let move = empty[Math.floor(Math.random() * empty.length)];
    board[move] = "O";
    checkResult();
    createBoard();
}

// ----- WIN CHECKING -----
const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkResult() {
    for (let w of wins) {
        const [a,b,c] = w;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a] === "X" ? playerWins() : playerLoses();
        }
    }

    if (!board.includes("")) {
        drawsEl.textContent = +drawsEl.textContent + 1;
        gameActive = false;
    }
}

// ----- ON WIN -----
let promoCode = "";

function playerWins() {
    winsEl.textContent = +winsEl.textContent + 1;
    gameActive = false;

    promoCode = Math.floor(10000 + Math.random() * 90000);

    // Показ игроку
    let popup = document.getElementById("promoPopup");
    document.getElementById("promoText").textContent =
        `Победа! Ваш промокод: ${promoCode}`;
    popup.classList.remove("hidden");

    // Отправка в Telegram
    sendTelegram(`Победа! Промокод выдан: ${promoCode}`);
}

// ----- ON LOSE -----
function playerLoses() {
    lossesEl.textContent = +lossesEl.textContent + 1;
    gameActive = false;

    document.getElementById("losePopup").classList.remove("hidden");

    sendTelegram("Проигрыш");
}

// ----- POPUP CONTROLS -----
function closePopup() {
    document.getElementById("promoPopup").classList.add("hidden");
}

function restartAfterLose() {
    document.getElementById("losePopup").classList.add("hidden");
    resetGame();
}

// ----- TELEGRAM -----
function sendTelegram(msg) {
    const BOT_TOKEN = "8448630392:AAG-3fE31Iv28tZwty95lSmu63pw9IrkAU0";
    const CHAT_ID = "@promo_test_channel";

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: msg
        })
    });
}

// ----- RESET -----
function resetGame() {
    board = ["","","","","","","","",""];
    gameActive = true;
    createBoard();
}

document.getElementById("newGame").onclick = resetGame;

