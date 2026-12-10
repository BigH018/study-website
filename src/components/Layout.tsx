import type { ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { useSync } from '../hooks/useSync';
import { useStudyTimer } from '../hooks/useStudyTimer';
import { daysBetween, todayISO } from '../lib/dates';
import { MODES } from '../modes';
import Icon, { type IconName } from './Icon';
import Logo from './Logo';
import SyncDot from './SyncDot';
import ThemeToggle from './ThemeToggle';
import { SITE_NAME } from '../config';

// Bottom tab bar on phones: the 5 most-used destinations. Everything else is on Home.
const TABS: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/practice', label: 'Practice', icon: 'quiz' },
  { to: '/review', label: 'Review', icon: 'repeat' },
  { to: '/mock', label: 'Mock', icon: 'timer' },
  { to: '/notes', label: 'Notes', icon: 'book' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { examDate, saveError, progress } = useProgress();
  const sync = useSync();
  const showSync = !!sync.user && sync.status !== 'signed-out' && sync.status !== 'unavailable';
  const syncLabel = { loading: 'Connecting', syncing: 'Syncing', synced: 'Synced', offline: 'Offline', error: 'Not synced' }[sync.status as string] ?? '';
  const days = daysBetween(todayISO(), examDate);
  const { pathname } = useLocation();
  // An in-progress mock exam hides navigation so it feels like the real exam (and taps can't leave it by accident).
  const immersive = pathname === '/mock' && !!progress.sessions.mock;
  useStudyTimer(pathname !== '/settings');

  return (
    <div className="min-h-dvh md:flex">
      {/* Desktop sidebar */}
      <aside className={`sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 ${immersive ? '' : 'md:flex'}`}>
        <Link to="/" className="flex items-center gap-3 px-5 py-5 text-lg leading-tight font-bold text-brand-800 dark:text-brand-200">
          <Logo className="size-11" /> {SITE_NAME}
        </Link>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4" aria-label="Main">
          <SideLink to="/" icon="home" label="Dashboard" />
          <p className="px-3 pt-4 pb-1 text-xs font-semibold tracking-wide text-slate-400 dark:text-slate-500 uppercase">Study modes</p>
          {MODES.map((m) => <SideLink key={m.path} to={m.path} icon={m.icon} label={m.title} />)}
          <p className="px-3 pt-4 pb-1 text-xs font-semibold tracking-wide text-slate-400 dark:text-slate-500 uppercase">More</p>
          <SideLink to="/results" icon="calendar" label="Mock results" />
          <SideLink to="/real-mocks" icon="external" label="“Real” Mocks" />
          <SideLink to="/printables" icon="printer" label="Printables (PDF)" />
          <SideLink to="/settings" icon="gear" label="Settings" />
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        {!immersive && (
          <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 px-4 py-2.5 backdrop-blur md:px-8">
            <Link to="/" className="flex items-center gap-2 font-bold text-brand-800 dark:text-brand-200 md:hidden">
              <Logo className="size-8" /> {SITE_NAME}
            </Link>
            <div className="ml-auto flex items-center gap-2">
              {showSync && (
                <Link to="/settings" title={`Progress sync: ${syncLabel}`} aria-label={`Progress sync: ${syncLabel}. Open settings`}
                  className="flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Icon name="cloud" className="size-5" />
                  <SyncDot status={sync.status} />
                  <span className="hidden lg:inline">{syncLabel}</span>
                </Link>
              )}
              <span className="rounded-full bg-brand-50 dark:bg-brand-950/50 px-3 py-1 text-sm font-semibold text-brand-800 dark:text-brand-200" title={`Exam date ${examDate}`}>
                {days > 1 ? `${days} days to exam` : days === 1 ? 'Exam tomorrow' : days === 0 ? 'Exam day!' : 'Exam done'}
              </span>
              <ThemeToggle />
              <Link to="/settings" aria-label="Settings"
                className={`grid size-11 place-items-center rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden ${pathname === '/settings' ? 'text-brand-700 dark:text-brand-300' : ''}`}>
                <Icon name="gear" />
              </Link>
            </div>
          </header>
        )}

        {saveError && (
          <div className="bg-amber-100 dark:bg-amber-900/40 px-4 py-2 text-sm text-amber-900 dark:text-amber-200" role="alert">
            Progress couldn’t be saved on this device (private browsing or storage full). Export your progress from Settings to keep it.
          </div>
        )}

        {/* Container queries (@4xl: etc.) respond to the space beside the sidebar: iPad portrait ≈ 776px, landscape ≈ 1120px. */}
        <main className="@container mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 md:px-8 md:pb-12">{children}</main>

        {/* Phone bottom tab bar */}
        {!immersive && (
          <nav aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
            {TABS.map((t) => (
              <NavLink key={t.to} to={t.to} end={t.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium ${isActive ? 'text-brand-700 dark:text-brand-300' : 'text-slate-500 dark:text-slate-400'}`}>
                <Icon name={t.icon} className="size-6" />
                {t.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

function SideLink({ to, icon, label }: { to: string; icon: IconName; label: string }) {
  return (
    <NavLink to={to} end={to === '/'}
      className={({ isActive }) =>
        `flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-[15px] font-medium ${
          isActive ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-800 dark:text-brand-200' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'}`}>
      <Icon name={icon} className="size-5" />
      {label}
    </NavLink>
  );
}
