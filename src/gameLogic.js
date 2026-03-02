export const GRID_SIZE = 20;

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITE = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};

export function createInitialState() {
  return {
    snake: [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ],
    direction: 'right',
    pendingDirection: 'right',
    food: { x: 15, y: 10 },
    score: 0,
    gameOver: false,
  };
}

export function setDirection(state, nextDirection) {
  if (!DIRECTIONS[nextDirection]) {
    return state;
  }
  if (OPPOSITE[state.direction] === nextDirection) {
    return state;
  }

  return {
    ...state,
    pendingDirection: nextDirection,
  };
}

export function randomEmptyCell(snake, gridSize, random = Math.random) {
  const occupied = new Set(snake.map((cell) => `${cell.x}:${cell.y}`));
  const openCells = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const key = `${x}:${y}`;
      if (!occupied.has(key)) {
        openCells.push({ x, y });
      }
    }
  }

  if (openCells.length === 0) {
    return null;
  }

  const index = Math.floor(random() * openCells.length);
  return openCells[index];
}

function isOutOfBounds(head, gridSize) {
  return head.x < 0 || head.y < 0 || head.x >= gridSize || head.y >= gridSize;
}

function isSelfCollision(head, snake) {
  return snake.some((segment) => segment.x === head.x && segment.y === head.y);
}

export function tick(state, gridSize = GRID_SIZE, random = Math.random) {
  if (state.gameOver) {
    return state;
  }

  const direction = state.pendingDirection;
  const movement = DIRECTIONS[direction];
  const currentHead = state.snake[0];
  const nextHead = {
    x: currentHead.x + movement.x,
    y: currentHead.y + movement.y,
  };

  if (isOutOfBounds(nextHead, gridSize) || isSelfCollision(nextHead, state.snake)) {
    return {
      ...state,
      direction,
      gameOver: true,
    };
  }

  const ateFood = nextHead.x === state.food.x && nextHead.y === state.food.y;
  const nextSnake = [nextHead, ...state.snake];

  if (!ateFood) {
    nextSnake.pop();
  }

  const nextFood = ateFood ? randomEmptyCell(nextSnake, gridSize, random) : state.food;

  return {
    ...state,
    snake: nextSnake,
    direction,
    food: nextFood,
    score: state.score + (ateFood ? 1 : 0),
    gameOver: nextFood === null,
  };
}
