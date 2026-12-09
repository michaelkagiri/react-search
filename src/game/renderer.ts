import { COLORS, GRID_SIZE } from '../config/constants';
import type { Frame, Position } from '../types';
import { stepParticles } from './particles';

function drawGrid(ctx: CanvasRenderingContext2D, size: number, cell: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  for (let i = 0; i <= GRID_SIZE; i++) {
    const p = i * cell;
    ctx.moveTo(p, 0); ctx.lineTo(p, size);
    ctx.moveTo(0, p); ctx.lineTo(size, p);
  }
  ctx.stroke();
}

function drawFood(ctx: CanvasRenderingContext2D, food: Position, cell: number, time: number) {
  const cx = (food.x + 0.5) * cell, cy = (food.y + 0.5) * cell;
  const radius = (cell / 2 - 2) * (Math.sin(time / 300) * 0.15 + 0.85);
  ctx.fillStyle = COLORS.food;
  ctx.globalAlpha = 0.2;
  ctx.beginPath(); ctx.arc(cx, cy, cell * 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath(); ctx.arc(cx - radius * 0.3, cy - radius * 0.3, radius * 0.3, 0, Math.PI * 2); ctx.fill();
}

function eyeOffsets(dir: Position): [number, number][] {
  if (dir.x === 1) return [[0.7, 0.3], [0.7, 0.7]];
  if (dir.x === -1) return [[0.3, 0.3], [0.3, 0.7]];
  if (dir.y === -1) return [[0.3, 0.3], [0.7, 0.3]];
  return [[0.3, 0.7], [0.7, 0.7]];
}

function drawSnake(ctx: CanvasRenderingContext2D, frame: Frame, cell: number) {
  const pad = 1, size = cell - pad * 2;
  frame.snake.forEach((seg, i) => {
    const x = seg.x * cell, y = seg.y * cell;
    ctx.fillStyle = i === 0 ? COLORS.snakeHead : COLORS.snakeBody;
    ctx.beginPath(); ctx.roundRect(x + pad, y + pad, size, size, i === 0 ? 6 : 4); ctx.fill();
    if (i !== 0) return;
    const r = cell * 0.12;
    for (const [ex, ey] of eyeOffsets(frame.direction)) {
      ctx.fillStyle = COLORS.eye;
      ctx.beginPath(); ctx.arc(x + cell * ex, y + cell * ey, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = COLORS.pupil;
      ctx.beginPath(); ctx.arc(x + cell * ex, y + cell * ey, r * 0.5, 0, Math.PI * 2); ctx.fill();
    }
  });
}

function drawParticles(ctx: CanvasRenderingContext2D, frame: Frame, cell: number) {
  for (const p of frame.particles) {
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x * cell, p.y * cell, 3 * p.life, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawFrame(ctx: CanvasRenderingContext2D, size: number, frame: Frame, gridColor: string, time: number) {
  if (!size) return;
  const cell = size / GRID_SIZE;
  ctx.clearRect(0, 0, size, size);
  drawGrid(ctx, size, cell, gridColor);
  drawFood(ctx, frame.food, cell, time);
  drawSnake(ctx, frame, cell);
  stepParticles(frame.particles);
  drawParticles(ctx, frame, cell);
}
