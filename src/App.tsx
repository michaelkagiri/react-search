import { CONTROL_OPTIONS, STORAGE_KEYS } from './config/constants';
import { ControlsMenu } from './components/ControlsMenu';
import { GameBoard } from './components/GameBoard';
import { HapticsToggle } from './components/HapticsToggle';
import { Header } from './components/Header';
import { Hint } from './components/Hint';
import { ScoreBoard } from './components/ScoreBoard';
import { ThemeMenu } from './components/ThemeMenu';
import { Toolbar } from './components/Toolbar';
import { TouchControls } from './components/TouchControls';
import { useKeyboardControls } from './hooks/useKeyboardControls';
import { usePersistentState } from './hooks/usePersistentState';
import { useSnakeGame } from './hooks/useSnakeGame';
import { useTheme } from './hooks/useTheme';
import type { ControlMode } from './types';

const CONTROL_IDS = CONTROL_OPTIONS.map(o => o.id);

export default function App() {
  const theme = useTheme();
  const game = useSnakeGame();
  const [controlMode, setControlMode] = usePersistentState<ControlMode>(STORAGE_KEYS.controls, 'dpad', CONTROL_IDS);

  useKeyboardControls({ status: game.status, turn: game.turn, start: game.start, togglePause: game.togglePause });

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[520px] select-none flex-col justify-center gap-3 p-3 sm:gap-4 sm:p-4">
      <Header>
        <ThemeMenu value={theme.preference} onChange={theme.setPreference} />
        <HapticsToggle />
      </Header>

      <div className="flex items-end justify-between">
        <ScoreBoard score={game.score} best={game.best} />
        <div className="hidden pointer-coarse:block">
          <ControlsMenu value={controlMode} onChange={setControlMode} />
        </div>
      </div>

      <Toolbar
        status={game.status}
        difficulty={game.difficulty}
        onDifficulty={game.setDifficulty}
        onPause={game.togglePause}
        onRestart={game.start}
      />

      <GameBoard
        frameRef={game.frameRef}
        theme={theme.resolved}
        status={game.status}
        score={game.score}
        isNewBest={game.isNewBest}
        onTurn={game.turn}
        onStart={game.start}
        onResume={game.togglePause}
      />

      <TouchControls mode={controlMode} onSteer={game.turn} />
      <Hint />
    </main>
  );
}
