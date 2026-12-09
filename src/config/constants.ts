import type { ControlMode, Difficulty, Direction, Position, ThemePreference } from '../types';

export const GRID_SIZE = 20;
export const MAX_QUEUED_TURNS = 2;
export const SWIPE_MIN_DISTANCE = 20;
export const PAD_STEER_DISTANCE = 18;

export const STORAGE_KEYS = {
  highScore: 'snakeHighScore',
  difficulty: 'snakeDifficulty',
  theme: 'snakeTheme',
  haptics: 'snakeHaptics',
  controls: 'snakeControls',
} as const;

export const DIFFICULTIES: Record<Difficulty, { label: string; speedMs: number; points: number }> = {
  easy: { label: 'Easy', speedMs: 150, points: 1 },
  medium: { label: 'Medium', speedMs: 100, points: 2 },
  hard: { label: 'Hard', speedMs: 65, points: 3 },
  insane: { label: 'Insane', speedMs: 40, points: 5 },
};
export const DIFFICULTY_IDS = Object.keys(DIFFICULTIES) as Difficulty[];
export const DEFAULT_DIFFICULTY: Difficulty = 'medium';

export const DIRECTION_VECTORS: Record<Direction, Position> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

/** Arrow keys and WASD */
export const KEY_TO_DIRECTION: Record<string, Direction> = {
  arrowup: 'up', w: 'up',
  arrowdown: 'down', s: 'down',
  arrowleft: 'left', a: 'left',
  arrowright: 'right', d: 'right',
};

export const THEME_OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: 'system', label: 'Auto' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'black', label: 'Black' },
];
export const CONTROL_OPTIONS: { id: ControlMode; label: string }[] = [
  { id: 'dpad', label: 'D-pad' },
  { id: 'pad', label: 'Pad' },
];

export const THEME_META_COLORS = { light: '#f1f5f9', dark: '#0f172a', black: '#000000' } as const;

export const COLORS = {
  snakeHead: '#10b981',
  snakeBody: '#059669',
  food: '#ef4444',
  eye: '#ffffff',
  pupil: '#0f172a',
  sparks: ['#10b981', '#f59e0b'],
} as const;
