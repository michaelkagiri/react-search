import type { ReactNode } from 'react';

export function Header({ children }: { children: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="text-xl font-bold tracking-wide text-primary sm:text-2xl">SNAKE</h1>
      <div className="flex items-center gap-1.5">{children}</div>
    </header>
  );
}
