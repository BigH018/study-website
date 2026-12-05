import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { daysBetween, formatLongDate, todayISO } from '../lib/dates';

export default function Countdown() {
  const { examDate } = useProgress();
  const days = daysBetween(todayISO(), examDate);
  return (
    <section className="rounded-2xl bg-brand-700 p-5 text-white shadow-sm">
      <p className="text-sm font-medium text-brand-100">CST exam · {formatLongDate(examDate)}</p>
      <p className="mt-1 text-4xl font-bold">
        {days > 0 ? <>{days} <span className="text-2xl font-semibold">day{days === 1 ? '' : 's'} to go</span></> : days === 0 ? 'Today — you’ve got this!' : 'Exam complete'}
      </p>
      <p className="mt-2 text-sm text-brand-100">
        Pass mark: 98 of 150 scored questions.{' '}
        <Link to="/settings" className="underline underline-offset-2">Change date</Link>
      </p>
    </section>
  );
}
