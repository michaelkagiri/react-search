import { useEffect, type RefObject } from 'react';
import { SWIPE_MIN_DISTANCE } from '../config/constants';
import { directionFromDelta } from '../lib/direction';
import type { Direction, Position } from '../types';

/** Touch and pen swipes on an element. Mouse is ignored (PC uses the keyboard). */
export function useSwipe(ref: RefObject<HTMLElement | null>, onSwipe: (d: Direction) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let origin: Position | null = null;
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') origin = { x: e.clientX, y: e.clientY }; };
    const up = (e: PointerEvent) => {
      if (!origin) return;
      const dx = e.clientX - origin.x, dy = e.clientY - origin.y;
      origin = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) >= SWIPE_MIN_DISTANCE) onSwipe(directionFromDelta(dx, dy));
    };
    const cancel = () => { origin = null; };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', cancel);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', cancel);
    };
  }, [ref, onSwipe]);
}
