import { Profiler } from 'react';

import { useComponentMonitor } from '../hooks/useComponentMonitor';
import { recordProfilerMetric } from '../lib/monitoring';

type GoalCardProps = {
  label: string;
  target: string;
  automation: string;
};

export function GoalCard({ label, target, automation }: GoalCardProps): JSX.Element {
  const metric = useComponentMonitor('GoalCard');

  return (
    <Profiler
      id={`GoalCard:${label}`}
      onRender={(_, __, actualDuration) => {
        recordProfilerMetric('GoalCard', actualDuration);
      }}
    >
      <article className="card" aria-label={label}>
        <h3>{label}</h3>
        <p>
          <strong>Target:</strong> {target}
        </p>
        <p>
          <strong>Workflow:</strong> {automation}
        </p>
        <small>
          Renders: {metric?.renders ?? 0} • Avg render: {metric?.avgRenderTimeMs ?? 0}ms • Last render:{' '}
          {metric?.lastRenderTimeMs ?? 0}ms
        </small>
      </article>
    </Profiler>
  );
}
