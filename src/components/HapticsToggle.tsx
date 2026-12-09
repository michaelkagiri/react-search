import { Vibrate } from 'lucide-react';
import { useState } from 'react';
import { haptic, hapticsEnabled, setHapticsEnabled } from '../lib/haptics';
import { Button } from './Button';

/** Shown on touch devices only, since desktop browsers have no haptics. */
export function HapticsToggle() {
  const [on, setOn] = useState(hapticsEnabled);
  const toggle = () => {
    const next = !on;
    setHapticsEnabled(next);
    setOn(next);
    haptic('light');
  };
  return (
    <Button
      aria-pressed={on}
      onClick={toggle}
      className="hidden !px-2.5 !py-1.5 text-xs pointer-coarse:inline-flex sm:text-sm"
    >
      <Vibrate size={15} className={on ? 'text-primary' : 'text-muted'} />
      Haptics: {on ? 'on' : 'off'}
    </Button>
  );
}
