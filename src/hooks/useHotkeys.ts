// Desktop keyboard shortcuts (CLAUDE.md §6.16). Keys are lower-case `KeyboardEvent.key` values, with
// ' ' named 'space'. Ignored while typing in a field, while a dialog is open, or with Ctrl/Cmd/Alt held.
import { useEffect, useRef } from 'react';

export type HotkeyMap = Record<string, ((e: KeyboardEvent) => void) | undefined>;

function isTyping(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false;
  return t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName);
}

export function useHotkeys(map: HotkeyMap, enabled = true) {
  const ref = useRef(map);
  useEffect(() => {
    ref.current = map;
  });
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (isTyping(e.target) || document.querySelector('[role="dialog"]')) return;
      const key = e.key === ' ' ? 'space' : e.key.toLowerCase();
      const fn = ref.current[key];
      if (!fn) return;
      // Don't let Enter/Space also "click" a focused button (double action).
      e.preventDefault();
      fn(e);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}

/** Build { '1': f(0), 'a': f(0), '2': f(1), 'b': f(1), ... } for answer-position shortcuts. */
export function answerKeys(pick: (pos: number) => void): HotkeyMap {
  const m: HotkeyMap = {};
  ['1', '2', '3', '4'].forEach((k, i) => (m[k] = () => pick(i)));
  ['a', 'b', 'c', 'd'].forEach((k, i) => (m[k] = () => pick(i)));
  return m;
}
