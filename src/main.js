import {
  GRID_SIZE,
  createInitialState,
  setDirection,
  tick,
} from './gameLogic.js';

const board = document.querySelector('#board');
const ctx = board.getContext('2d');
const scoreEl = document.querySelector('#score');
const statusEl = document.querySelector('#status');
const restartBtn = document.querySelector('#restart');
const controlButtons = document.querySelectorAll('[data-dir]');

const CELL_SIZE = board.width / GRID_SIZE;
const TICK_MS = 130;

let state = createInitialState();
let timer;

function render() {
  ctx.clearRect(0, 0, board.width, board.height);

  ctx.fillStyle = '#34d399';
  state.snake.forEach((cell, index) => {
    ctx.fillStyle = index === 0 ? '#10b981' : '#34d399';
    ctx.fillRect(cell.x * CELL_SIZE, cell.y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
  });

  if (state.food) {
    ctx.fillStyle = '#f87171';
    ctx.fillRect(
      state.food.x * CELL_SIZE,
      state.food.y * CELL_SIZE,
      CELL_SIZE - 1,
      CELL_SIZE - 1,
    );
  }

  scoreEl.textContent = String(state.score);

  if (state.gameOver) {
    statusEl.textContent = state.food ? 'Game over. Press Restart to play again.' : 'You win! Press Restart to play again.';
  } else {
    statusEl.textContent = 'Use Arrow keys or WASD to move.';
  }
}

function runTick() {
  state = tick(state);
  render();

  if (state.gameOver) {
    clearInterval(timer);
  }
}

function start() {
  clearInterval(timer);
  timer = setInterval(runTick, TICK_MS);
  render();
}

function mapKeyToDirection(key) {
  switch (key.toLowerCase()) {
    case 'arrowup':
    case 'w':
      return 'up';
    case 'arrowdown':
    case 's':
      return 'down';
    case 'arrowleft':
    case 'a':
      return 'left';
    case 'arrowright':
    case 'd':
      return 'right';
    default:
      return null;
  }
}

document.addEventListener('keydown', (event) => {
  const nextDir = mapKeyToDirection(event.key);
  if (!nextDir) {
    return;
  }
  event.preventDefault();
  state = setDirection(state, nextDir);
});

controlButtons.forEach((button) => {
  button.addEventListener('click', () => {
    state = setDirection(state, button.dataset.dir);
  });
});

restartBtn.addEventListener('click', () => {
  state = createInitialState();
  start();
});

start();
