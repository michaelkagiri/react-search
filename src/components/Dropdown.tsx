import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export interface DropdownOption<T extends string> { id: T; label: string }

interface Props<T extends string> {
  label: string;
  value: T;
  options: readonly DropdownOption<T>[];
  onChange: (value: T) => void;
  icon: ReactNode;
  align?: 'left' | 'right';
}

export function Dropdown<T extends string>({ label, value, options, onChange, icon, align = 'right' }: Props<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = options.find(o => o.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    itemRefs.current[Math.max(0, options.findIndex(o => o.id === value))]?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, options, value]);

  const onMenuKeyDown = (e: KeyboardEvent) => {
    const items = itemRefs.current.filter((el): el is HTMLButtonElement => !!el);
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); triggerRef.current?.focus(); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${current.label}`}
        onClick={e => { setOpen(o => !o); if (open && e.detail > 0) e.currentTarget.blur(); }}
        className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-fg transition-colors hover:bg-surface2 sm:text-sm"
      >
        <span className="text-muted">{icon}</span>
        {current.label}
        <ChevronDown size={14} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          role="menu"
          aria-label={label}
          data-no-game-keys
          onKeyDown={onMenuKeyDown}
          className={`animate-fade-in absolute top-full z-20 mt-1 min-w-32 rounded-xl border border-line bg-surface p-1 ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          {options.map((o, i) => (
            <button
              key={o.id}
              ref={el => { itemRefs.current[i] = el; }}
              type="button"
              role="menuitemradio"
              aria-checked={o.id === value}
              onClick={() => { onChange(o.id); setOpen(false); }}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-sm text-fg hover:bg-surface2 focus:bg-surface2 focus:outline-none"
            >
              {o.label}
              {o.id === value && <Check size={14} className="text-primary" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
