const gameContainer = document.getElementById('game');
const message = document.getElementById('message');
const resetBtn = document.getElementById('reset');
const scoreXElement = document.getElementById('scoreX');
const scoreOElement = document.getElementById('scoreO');
const turnElement = document.getElementById('currentTurn');

let board = Array(9).fill('');
let currentPlayer = 'X'; // X = Jugador 1, O = Jugador 2
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

// Crear celdas
for (let i = 0; i < 9; i++) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  cell.dataset.index = i;
  cell.addEventListener('click', handleCellClick);
  gameContainer.appendChild(cell);
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== '' || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('scale-0');

  setTimeout(() => e.target.classList.remove('scale-0'), 50);
  e.target.classList.add('scale-100', 'transform', 'transition', 'duration-300');

  if (checkWinner()) {
    const winnerName = currentPlayer === 'X' ? "Jugador 1" : "Jugador 2";
    message.textContent = `🏆 ¡${winnerName} gana!`;
    gameActive = false;
    highlightWinner();

    // Actualizar puntuación
    if (currentPlayer === 'X') {
      scoreX++;
      scoreXElement.textContent = scoreX;
    } else {
      scoreO++;
      scoreOElement.textContent = scoreO;
    }

    // Reiniciar juego automáticamente en 2 segundos
    setTimeout(resetBoard, 2000);
    return;
  }

  if (!board.includes('')) {
    message.textContent = '🤝 ¡Empate!';
    gameActive = false;
    setTimeout(resetBoard, 2000);
    return;
  }

  // Cambiar turno
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  turnElement.textContent = `Turno de ${currentPlayer === 'X' ? 'Jugador 1' : 'Jugador 2'}`;
}

function checkWinner() {
  const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (const combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      combo.forEach(idx => document.querySelector(`[data-index='${idx}']`).classList.add('winner'));
      return true;
    }
  }
  return false;
}

function highlightWinner() {}

function resetBoard() {
  board.fill('');
  currentPlayer = 'X';
  gameActive = true;
  message.textContent = '';
  turnElement.textContent = `Turno de Jugador 1`;
  document.querySelectorAll('#game div').forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

// Reiniciar juego y puntuaciones al presionar botón
resetBtn.addEventListener('click', () => {
  // Reiniciar tablero
  resetBoard();
  // Reiniciar puntuaciones
  scoreX = 0;
  scoreO = 0;
  scoreXElement.textContent = scoreX;
  scoreOElement.textContent = scoreO;
});
