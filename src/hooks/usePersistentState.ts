import { useCallback, useState } from 'react';
import { readStorage, writeStorage } from '../lib/storage';

/** String-valued state saved to localStorage, restricted to an allowed set of values. */
export function usePersistentState<T extends string>(key: string, fallback: T, allowed: readonly T[]) {
  const [value, setValue] = useState<T>(() => {
    const saved = readStorage(key) as T | null;
    return saved && allowed.includes(saved) ? saved : fallback;
  });
  const update = useCallback((next: T) => {
    setValue(next);
    writeStorage(key, next);
  }, [key]);
  return [value, update] as const;
}
