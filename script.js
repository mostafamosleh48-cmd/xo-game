const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const resetBtn = document.getElementById("reset");
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-draw"),
};

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let scores = { X: 0, O: 0, draw: 0 };

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.setAttribute("aria-label", `Cell ${index + 1}, ${currentPlayer}`);

  const winningLine = findWinningLine();
  if (winningLine) {
    gameOver = true;
    winningLine.forEach((i) => cells[i].classList.add("win"));
    statusText.textContent = `Player ${currentPlayer} wins!`;
    addPoint(currentPlayer);
    return;
  }

  if (board.every((value) => value !== "")) {
    gameOver = true;
    statusText.textContent = "It's a draw!";
    addPoint("draw");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function findWinningLine() {
  return WIN_LINES.find(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function addPoint(key) {
  scores[key] += 1;
  renderScores();
}

function renderScores() {
  Object.keys(scores).forEach((key) => {
    scoreEls[key].textContent = scores[key];
  });
}

// Reset clears the score and starts a fresh round
function resetScores() {
  scores = { X: 0, O: 0, draw: 0 };
  renderScores();
  restartGame();
}

// Restart starts a new round and keeps the score
function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";

  cells.forEach((cell, i) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
    cell.setAttribute("aria-label", `Cell ${i + 1}`);
  });
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", resetScores);
