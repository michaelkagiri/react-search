import { Play, Trophy } from 'lucide-react';
import type { GameStatus } from '../types';
import { Button } from './Button';

interface Props {
  status: GameStatus;
  score: number;
  isNewBest: boolean;
  onStart: () => void;
  onResume: () => void;
}

export function Overlay({ status, score, isNewBest, onStart, onResume }: Props) {
  if (status === 'playing') return null;
  return (
    <div className="animate-fade-in absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-overlay p-4 text-center">
      {status === 'idle' && (
        <>
          <div className="animate-pop-in text-3xl font-bold text-primary">SNAKE</div>
          <p className="mb-3 text-sm text-muted">Choose a difficulty and press play</p>
          <Button variant="primary" onClick={onStart}><Play size={18} />Play</Button>
        </>
      )}
      {status === 'paused' && (
        <>
          <div className="animate-pop-in text-3xl font-bold text-warning">PAUSED</div>
          <p className="mb-3 text-sm text-muted">Press Space or tap Resume</p>
          <Button variant="primary" onClick={onResume}><Play size={18} />Resume</Button>
        </>
      )}
      {status === 'gameover' && (
        <>
          <div className="animate-pop-in text-3xl font-bold text-danger">GAME OVER</div>
          <p className="text-lg text-fg">Final score: <strong>{score}</strong></p>
          {isNewBest && (
            <p className="animate-blink flex items-center gap-1.5 font-bold text-warning">
              <Trophy size={16} />New high score
            </p>
          )}
          <Button variant="primary" className="mt-3" onClick={onStart}><Play size={18} />Play again</Button>
        </>
      )}
    </div>
  );
}
