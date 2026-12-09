import { Pause, Play, RotateCcw } from 'lucide-react';
import { DIFFICULTIES, DIFFICULTY_IDS } from '../config/constants';
import type { Difficulty, GameStatus } from '../types';
import { Button } from './Button';

interface Props {
  status: GameStatus;
  difficulty: Difficulty;
  onDifficulty: (d: Difficulty) => void;
  onPause: () => void;
  onRestart: () => void;
}

export function Toolbar({ status, difficulty, onDifficulty, onPause, onRestart }: Props) {
  const locked = status === 'playing';
  const canPause = status === 'playing' || status === 'paused';
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex gap-0.5 rounded-lg border border-line bg-surface p-0.5" role="group" aria-label="Difficulty">
        {DIFFICULTY_IDS.map(id => (
          <button
            key={id}
            type="button"
            disabled={locked}
            aria-pressed={difficulty === id}
            onClick={e => { onDifficulty(id); if (e.detail > 0) e.currentTarget.blur(); }}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              difficulty === id ? 'bg-primary text-white' : 'text-muted hover:text-fg'
            } ${locked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
          >
            {DIFFICULTIES[id].label}
          </button>
        ))}
      </div>
      <div className="flex gap-1.5">
        <Button onClick={onPause} disabled={!canPause}>
          {status === 'paused' ? <Play size={15} /> : <Pause size={15} />}
          {status === 'paused' ? 'Resume' : 'Pause'}
        </Button>
        <Button variant="solid" onClick={onRestart}>
          <RotateCcw size={15} />
          Restart
        </Button>
      </div>
    </div>
  );
}
