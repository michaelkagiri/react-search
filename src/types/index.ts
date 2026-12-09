export interface Position { x: number; y: number }
export type Direction = 'up' | 'down' | 'left' | 'right';
export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';
export type Difficulty = 'easy' | 'medium' | 'hard' | 'insane';
export type ThemePreference = 'system' | 'light' | 'dark' | 'black';
export type ResolvedTheme = Exclude<ThemePreference, 'system'>;
export type ControlMode = 'dpad' | 'pad';

/** Particle position and velocity are in grid cells, so they scale with the board. */
export interface Particle { x: number; y: number; vx: number; vy: number; life: number; color: string }

/** Everything the renderer needs to draw one frame. Mutated by the game loop. */
export interface Frame {
  snake: Position[];
  food: Position;
  direction: Position;
  particles: Particle[];
}
