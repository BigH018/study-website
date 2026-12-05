// Light / dark theme. The choice is per device (localStorage, never synced): each screen has its own lighting.
// index.html runs the same logic inline before first paint, so there is no white flash on load.

export type ThemePref = 'system' | 'light' | 'dark';
export const THEME_KEY = 'cst-theme';
const THEME_COLORS = { light: '#0f766e', dark: '#020617' } as const; // <meta name="theme-color">

const systemDark = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

export function getThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch { /* storage unavailable */ }
  return 'system';
}

export function isDark(pref: ThemePref = getThemePref()): boolean {
  return pref === 'dark' || (pref === 'system' && systemDark());
}

export function applyTheme(pref: ThemePref = getThemePref()): void {
  const dark = isDark(pref);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[dark ? 'dark' : 'light']);
}

const listeners = new Set<() => void>();
const notify = () => { applyTheme(); listeners.forEach((l) => l()); };

export function setThemePref(pref: ThemePref): void {
  try {
    if (pref === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, pref);
  } catch { /* storage unavailable: still apply for this visit */ }
  applyTheme(pref);
  listeners.forEach((l) => l());
}

/** Subscribe to theme changes (this tab, other tabs, and the OS setting while on "system"). */
export function subscribeTheme(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', notify);
    window.addEventListener('storage', onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.matchMedia?.('(prefers-color-scheme: dark)').removeEventListener('change', notify);
      window.removeEventListener('storage', onStorage);
    }
  };
}

function onStorage(e: StorageEvent) {
  if (e.key === THEME_KEY || e.key === null) notify();
}
