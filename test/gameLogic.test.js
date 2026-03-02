import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  randomEmptyCell,
  setDirection,
  tick,
} from '../src/gameLogic.js';

test('snake moves by one cell each tick', () => {
  const state = createInitialState();
  const next = tick(state, 20, () => 0);

  assert.deepEqual(next.snake[0], { x: 11, y: 10 });
  assert.equal(next.score, 0);
  assert.equal(next.gameOver, false);
});

test('snake grows and score increases when food is eaten', () => {
  const state = {
    ...createInitialState(),
    food: { x: 11, y: 10 },
  };

  const next = tick(state, 20, () => 0);

  assert.equal(next.snake.length, state.snake.length + 1);
  assert.equal(next.score, 1);
  assert.notDeepEqual(next.food, state.food);
});

test('reverse direction is ignored', () => {
  const state = createInitialState();
  const next = setDirection(state, 'left');

  assert.equal(next.pendingDirection, 'right');
});

test('wall collisions end the game', () => {
  const state = {
    ...createInitialState(),
    snake: [{ x: 19, y: 10 }, { x: 18, y: 10 }, { x: 17, y: 10 }],
    direction: 'right',
    pendingDirection: 'right',
  };

  const next = tick(state, 20, () => 0);

  assert.equal(next.gameOver, true);
});

test('food placement uses only empty cells', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 },
  ];

  const food = randomEmptyCell(snake, 2, () => 0.1);

  assert.deepEqual(food, { x: 1, y: 1 });
});
