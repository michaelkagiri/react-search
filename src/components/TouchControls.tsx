import type { ControlMode, Direction } from '../types';
import { DPad } from './DPad';
import { TrackPad } from './TrackPad';

interface Props { mode: ControlMode; onSteer: (d: Direction) => void }

/** On-screen controls are for touch devices; PC players use the keyboard. */
export function TouchControls({ mode, onSteer }: Props) {
  return (
    <div className="hidden pointer-coarse:block">
      {mode === 'pad' ? <TrackPad onSteer={onSteer} /> : <DPad onSteer={onSteer} />}
    </div>
  );
}
