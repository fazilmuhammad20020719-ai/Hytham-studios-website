/*
 * Light / dark theme. Dark is the brand default.
 * The choice is saved in localStorage; index.html applies it before the first paint.
 */
import { useEffect, useState } from 'react';

const KEY = 'hs-theme';
const listeners = new Set();

export const getTheme = () => (document.documentElement.classList.contains('light') ? 'light' : 'dark');

export function setTheme(theme) {
  const root = document.documentElement;
  root.classList.add('theme-switching');
  root.classList.toggle('light', theme === 'light');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#0B0B0C');
  try { localStorage.setItem(KEY, theme); } catch { /* private mode */ }
  listeners.forEach((fn) => fn(theme));
  window.setTimeout(() => root.classList.remove('theme-switching'), 600);
}

export function useTheme() {
  const [theme, set] = useState(getTheme);
  useEffect(() => {
    listeners.add(set);
    return () => listeners.delete(set);
  }, []);
  return [theme, () => setTheme(theme === 'light' ? 'dark' : 'light')];
}
