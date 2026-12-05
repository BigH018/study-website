// Active study-time tracking (CLAUDE.md §6.13): while the page is visible AND there was input in the
// last 2 minutes, add elapsed seconds to studyLog[today].seconds. Flushes every 15 s and on hide.
import { useEffect, useRef } from 'react';
import { addStudySeconds } from '../lib/progressOps';
import { useProgress } from './useProgress';

const IDLE_MS = 120_000;
const FLUSH_MS = 15_000;

export function useStudyTimer(enabled: boolean) {
  const { update } = useProgress();
  const lastInput = useRef(0);
  const pending = useRef(0); // ms accumulated but not yet saved
  const lastTick = useRef(0);

  useEffect(() => {
    lastInput.current = Date.now();
    lastTick.current = Date.now();
    const onInput = () => (lastInput.current = Date.now());
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, onInput, { passive: true }));

    const tick = () => {
      const now = Date.now();
      const dt = now - lastTick.current;
      lastTick.current = now;
      if (enabled && document.visibilityState === 'visible' && now - lastInput.current < IDLE_MS) {
        pending.current += Math.min(dt, FLUSH_MS * 2);
      }
    };
    const flush = () => {
      tick();
      const secs = Math.floor(pending.current / 1000);
      if (secs > 0) {
        pending.current -= secs * 1000;
        update((p) => addStudySeconds(p, secs));
      }
    };
    const iv = window.setInterval(flush, FLUSH_MS);
    const onVis = () => (document.visibilityState === 'hidden' ? flush() : (lastTick.current = Date.now()));
    document.addEventListener('visibilitychange', onVis);
    return () => {
      flush();
      window.clearInterval(iv);
      document.removeEventListener('visibilitychange', onVis);
      events.forEach((e) => window.removeEventListener(e, onInput));
    };
  }, [enabled, update]);
}
