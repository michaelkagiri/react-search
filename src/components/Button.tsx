import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'solid' | 'secondary';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark px-8 py-3 rounded-xl text-base',
  solid: 'bg-primary text-white hover:bg-primary-dark px-3 py-2 rounded-lg text-sm',
  secondary: 'bg-surface text-fg border border-line hover:bg-surface2 px-3 py-2 rounded-lg text-sm',
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant }

/** Drops focus after a mouse click so Space keeps pausing the game instead of re-pressing the button. */
export function Button({ variant = 'secondary', className = '', onClick, ...rest }: Props) {
  return (
    <button
      type="button"
      {...rest}
      onClick={e => { onClick?.(e); if (e.detail > 0) e.currentTarget.blur(); }}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${VARIANTS[variant]} ${className}`}
    />
  );
}
