import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, type LucideIcon } from 'lucide-react';
import type { Direction } from '../types';

const KEYS: { dir: Direction; Icon: LucideIcon; area: string }[] = [
  { dir: 'up', Icon: ChevronUp, area: 'up' },
  { dir: 'left', Icon: ChevronLeft, area: 'left' },
  { dir: 'right', Icon: ChevronRight, area: 'right' },
  { dir: 'down', Icon: ChevronDown, area: 'down' },
];

export function DPad({ onSteer }: { onSteer: (d: Direction) => void }) {
  return (
    <div
      className="mx-auto grid w-fit grid-cols-3 gap-1.5"
      style={{ gridTemplateAreas: '". up ." "left . right" ". down ."' }}
    >
      {KEYS.map(({ dir, Icon, area }) => (
        <button
          key={dir}
          type="button"
          aria-label={dir}
          style={{ gridArea: area }}
          onPointerDown={e => { e.preventDefault(); onSteer(dir); }}
          className="flex h-[60px] w-[60px] touch-none items-center justify-center rounded-xl border border-line bg-surface text-fg transition active:scale-90 active:bg-primary active:text-white"
        >
          <Icon size={26} />
        </button>
      ))}
    </div>
  );
}
