import ComingSoon from '../components/ComingSoon';
import PageHeader from '../components/PageHeader';
import { MODE_BY_PATH } from '../modes';

export default function ExplainIt() {
  const mode = MODE_BY_PATH['/explain'];
  return (
    <div>
      <PageHeader title={mode.title} method={mode.method}>{mode.blurb}</PageHeader>
      <ComingSoon>
        <p>You’ll see a question with its correct answer highlighted. Type <em>why</em> it’s right in your own words, then compare with the model explanation and mark yourself Got it / Partly / Missed it.</p>
      </ComingSoon>
    </div>
  );
}
