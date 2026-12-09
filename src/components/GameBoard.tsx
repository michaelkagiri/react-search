import { useRef, type RefObject } from 'react';
import { useCanvasRenderer } from '../hooks/useCanvasRenderer';
import { useSwipe } from '../hooks/useSwipe';
import type { Direction, Frame, GameStatus, ResolvedTheme } from '../types';
import { Overlay } from './Overlay';

interface Props {
  frameRef: RefObject<Frame>;
  theme: ResolvedTheme;
  status: GameStatus;
  score: number;
  isNewBest: boolean;
  onTurn: (d: Direction) => void;
  onStart: () => void;
  onResume: () => void;
}

export function GameBoard({ frameRef, theme, status, score, isNewBest, onTurn, onStart, onResume }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useCanvasRenderer(canvasRef, frameRef, theme);
  useSwipe(canvasRef, onTurn);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-xl border-2 border-line bg-board">
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />
      <Overlay status={status} score={score} isNewBest={isNewBest} onStart={onStart} onResume={onResume} />
    </div>
  );
}
