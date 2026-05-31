const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreDraw = document.getElementById('scoreDraw');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, Draw: 0 };

const winCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function checkWinner() {
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], combo };
    }
  }
  if (board.every(cell => cell !== '')) {
    return { winner: 'Draw', combo: [] };
  }
  return null;
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (gameOver || board[index] !== '') return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken', currentPlayer === 'X' ? 'x-cell' : 'o-cell');

  const result = checkWinner();

  if (result) {
    gameOver = true;
    if (result.winner === 'Draw') {
      status.textContent = "It's a Draw!";
      scores.Draw++;
      scoreDraw.textContent = scores.Draw;
    } else {
      status.textContent = 'Player ' + result.winner + ' Wins!';
      result.combo.forEach(i => cells[i].classList.add('win'));
      scores[result.winner]++;
      if (result.winner === 'X') scoreX.textContent = scores.X;
      else scoreO.textContent = scores.O;
    }
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = "Player " + currentPlayer + "'s turn";
  }
}

function restartGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = "Player X's turn";
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
