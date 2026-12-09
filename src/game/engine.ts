import { GRID_SIZE } from '../config/constants';
import type { Position } from '../types';

export const samePosition = (a: Position, b: Position) => a.x === b.x && a.y === b.y;
export const isOpposite = (a: Position, b: Position) => a.x === -b.x && a.y === -b.y;
export const nextHead = (head: Position, dir: Position): Position => ({ x: head.x + dir.x, y: head.y + dir.y });
export const hitsWall = (p: Position) => p.x < 0 || p.y < 0 || p.x >= GRID_SIZE || p.y >= GRID_SIZE;
export const hitsSelf = (snake: Position[], p: Position) => snake.some(s => samePosition(s, p));

export function createInitialSnake(): Position[] {
  const mid = Math.floor(GRID_SIZE / 2);
  return [{ x: mid, y: mid }, { x: mid - 1, y: mid }, { x: mid - 2, y: mid }];
}

/** A random free cell, or null when the snake fills the whole board. */
export function randomFood(snake: Position[]): Position | null {
  const free: Position[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (!snake.some(s => s.x === x && s.y === y)) free.push({ x, y });
    }
  }
  return free.length ? free[Math.floor(Math.random() * free.length)] : null;
}
