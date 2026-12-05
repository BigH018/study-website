import { useSyncExternalStore } from 'react';
import { getThemePref, isDark, setThemePref, subscribeTheme, type ThemePref } from '../lib/theme';

/** { pref: 'system' | 'light' | 'dark', dark: what is showing now, setPref } */
export function useTheme(): { pref: ThemePref; dark: boolean; setPref: (p: ThemePref) => void } {
  const pref = useSyncExternalStore(subscribeTheme, getThemePref);
  const dark = useSyncExternalStore(subscribeTheme, () => isDark(pref));
  return { pref, dark, setPref: setThemePref };
}
