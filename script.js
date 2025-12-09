let size = 5;
let board = [];

/* Live Timestamp (updates every second) */
function updateTimestamp() {
    setInterval(() => {
        const now = new Date();

        const formatted =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0") + " " +
            String(now.getHours()).padStart(2, "0") + ":" +
            String(now.getMinutes()).padStart(2, "0") + ":" +
            String(now.getSeconds()).padStart(2, "0");

        document.getElementById("lastModified").textContent = formatted;
    }, 1000);
}

window.onload = () => {
    updateTimestamp();
    document.getElementById("newGameBtn").onclick = newGame;
    document.getElementById("boardSizeSelect").onchange = updateSize;
    document.getElementById("darkModeBtn").onclick = toggleDarkMode;

    newGame();
};

/* Dark Mode */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

/* Board Size Change */
function updateSize() {
    size = parseInt(document.getElementById("boardSizeSelect").value);
    newGame();
}

/* Create Board */
function newGame() {
    const container = document.getElementById("gameBoard");
    container.innerHTML = "";

    container.style.gridTemplateColumns = `repeat(${size}, 55px)`;
    board = Array(size * size).fill(false);

    for (let i = 0; i < board.length; i++) {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.dataset.index = i;
        tile.onclick = () => handleClick(i);
        container.appendChild(tile);
    }

    generateSolvableBoard();
}

/* Tile Toggle */
function toggle(index) {
    board[index] = !board[index];
    document.querySelector(`[data-index='${index}']`)
        .classList.toggle("off", board[index]);
}

/* When User Clicks a Tile */
function handleClick(i) {
    playClick();

    toggle(i);

    if (i % size !== 0) toggle(i - 1);
    if (i % size !== size - 1) toggle(i + 1);
    if (i - size >= 0) toggle(i - size);
    if (i + size < board.length) toggle(i + size);

    checkWin();
}

/* Generate Solvable Board */
function generateSolvableBoard() {
    for (let i = 0; i < size * 4; i++) {
        const r = Math.floor(Math.random() * board.length);
        handleClick(r);
    }
}

/* Win Check */
function checkWin() {
    if (board.every(v => v === false)) {
        setTimeout(() => alert("🎉 You win!"), 50);
    }
}

/* Click Sound */
function playClick() {
    const sound = document.getElementById("clickSound");
    sound.currentTime = 0;
    sound.play();
}
