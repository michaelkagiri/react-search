import { useEffect, useLayoutEffect, useState } from 'react';
import { STORAGE_KEYS, THEME_META_COLORS, THEME_OPTIONS } from '../config/constants';
import type { ResolvedTheme, ThemePreference } from '../types';
import { usePersistentState } from './usePersistentState';

const THEME_IDS = THEME_OPTIONS.map(t => t.id);
const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

export function useTheme() {
  const [preference, setPreference] = usePersistentState<ThemePreference>(STORAGE_KEYS.theme, 'system', THEME_IDS);
  const [systemDark, setSystemDark] = useState(() => darkQuery().matches);

  useEffect(() => {
    const query = darkQuery();
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const resolved: ResolvedTheme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  // Layout effect so the CSS variables are updated before the canvas reads them
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolved;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_META_COLORS[resolved]);
  }, [resolved]);

  return { preference, setPreference, resolved };
}
