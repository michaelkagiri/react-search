import { Gamepad2 } from 'lucide-react';
import { CONTROL_OPTIONS } from '../config/constants';
import { haptic } from '../lib/haptics';
import type { ControlMode } from '../types';
import { Dropdown } from './Dropdown';

interface Props { value: ControlMode; onChange: (v: ControlMode) => void }

export function ControlsMenu({ value, onChange }: Props) {
  return (
    <Dropdown
      label="Controls"
      value={value}
      options={CONTROL_OPTIONS}
      icon={<Gamepad2 size={15} />}
      onChange={v => { onChange(v); haptic('tick'); }}
    />
  );
}
