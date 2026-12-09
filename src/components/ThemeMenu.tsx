import { Palette } from 'lucide-react';
import { THEME_OPTIONS } from '../config/constants';
import { haptic } from '../lib/haptics';
import type { ThemePreference } from '../types';
import { Dropdown } from './Dropdown';

interface Props { value: ThemePreference; onChange: (v: ThemePreference) => void }

export function ThemeMenu({ value, onChange }: Props) {
  return (
    <Dropdown
      label="Theme"
      value={value}
      options={THEME_OPTIONS}
      icon={<Palette size={15} />}
      onChange={v => { onChange(v); haptic('tick'); }}
    />
  );
}
