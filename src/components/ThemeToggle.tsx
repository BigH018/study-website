import { useTheme } from '../hooks/useTheme';
import Icon from './Icon';

/** One-tap light/dark switch for the top bar. Settings also offers "Match device". */
export default function ThemeToggle() {
  const { dark, setPref } = useTheme();
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button type="button" onClick={() => setPref(dark ? 'light' : 'dark')} aria-label={label} title={label}
      className="grid size-11 place-items-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}
