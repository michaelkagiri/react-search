import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { PAD_STEER_DISTANCE } from '../config/constants';
import { directionFromDelta } from '../lib/direction';
import type { Direction, Position } from '../types';

/**
 * Drag anywhere on the pad. Every time the thumb moves far enough in one direction the snake
 * turns and the drag origin resets, so one continuous drag can keep steering.
 */
export function TrackPad({ onSteer }: { onSteer: (d: Direction) => void }) {
  const origin = useRef<Position | null>(null);
  const [thumb, setThumb] = useState<Position | null>(null);

  const local = (e: PointerEvent<HTMLDivElement>): Position => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    origin.current = { x: e.clientX, y: e.clientY };
    setThumb(local(e));
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!origin.current) return;
    setThumb(local(e));
    const dx = e.clientX - origin.current.x, dy = e.clientY - origin.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= PAD_STEER_DISTANCE) {
      onSteer(directionFromDelta(dx, dy));
      origin.current = { x: e.clientX, y: e.clientY };
    }
  };
  const onEnd = () => { origin.current = null; setThumb(null); };

  return (
    <div
      role="application"
      aria-label="Steering pad. Drag to steer."
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onEnd}
      onPointerCancel={onEnd}
      className="relative mx-auto h-36 w-full max-w-[480px] touch-none overflow-hidden rounded-xl border border-line bg-surface"
    >
      <ChevronUp size={18} className="absolute left-1/2 top-2 -translate-x-1/2 text-line" />
      <ChevronDown size={18} className="absolute bottom-2 left-1/2 -translate-x-1/2 text-line" />
      <ChevronLeft size={18} className="absolute left-2 top-1/2 -translate-y-1/2 text-line" />
      <ChevronRight size={18} className="absolute right-2 top-1/2 -translate-y-1/2 text-line" />
      <span className={`absolute inset-x-0 bottom-3 text-center text-xs text-muted transition-opacity ${thumb ? 'opacity-0' : ''}`}>
        Drag to steer
      </span>
      {thumb && (
        <span
          className="pointer-events-none absolute h-11 w-11 rounded-full border-2 border-primary bg-primary/20"
          style={{ left: thumb.x - 22, top: thumb.y - 22 }}
        />
      )}
    </div>
  );
}
