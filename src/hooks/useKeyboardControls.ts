import { useEffect } from 'react';
import { KEY_TO_DIRECTION } from '../config/constants';
import type { Direction, GameStatus } from '../types';

interface Options {
  status: GameStatus;
  turn: (d: Direction) => void;
  start: () => void;
  togglePause: () => void;
}

/** Arrow keys and WASD steer, Space or Escape pauses, Space or Enter starts. */
export function useKeyboardControls({ status, turn, start, togglePause }: Options) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-game-keys]')) return; // open menus handle their own keys
      const key = e.key.toLowerCase();
      const direction = KEY_TO_DIRECTION[key];
      if (direction) {
        e.preventDefault();
        turn(direction);
        return;
      }
      const onButton = target?.tagName === 'BUTTON'; // let a focused button handle Space and Enter
      const inGame = status === 'playing' || status === 'paused';
      if (key === ' ' && !onButton) {
        e.preventDefault();
        if (inGame) togglePause(); else start();
      } else if (key === 'enter' && !onButton && !inGame) {
        e.preventDefault();
        start();
      } else if (key === 'escape' && status === 'playing') {
        togglePause();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [status, turn, start, togglePause]);
}
