import { Link } from 'react-router-dom';
import ComingSoon from '../components/ComingSoon';
import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { useProgress } from '../hooks/useProgress';

export default function Results() {
  const { progress } = useProgress();
  return (
    <div>
      <PageHeader title="Mock exam results" />
      {progress.mocks.length === 0 ? (
        <EmptyState title="No mock exams yet">
          <Link to="/mock" className="text-brand-700 underline">Take your first mock exam</Link>
        </EmptyState>
      ) : (
        <ComingSoon />
      )}
    </div>
  );
}
