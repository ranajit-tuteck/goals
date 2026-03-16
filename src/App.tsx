import { GoalCard } from './components/GoalCard';
import { useMetricsSnapshot } from './hooks/useComponentMonitor';
import { resetMetrics } from './lib/monitoring';

const goals = [
  {
    label: 'Advanced Linting Enforcement',
    target: 'Zero lint warnings merged to main branch',
    automation: 'CI gate on pull requests'
  },
  {
    label: 'Optimized Bundling',
    target: 'JavaScript bundle under 250 KB gzip threshold',
    automation: 'Automated bundle-size check script'
  },
  {
    label: 'Component-Level Monitoring',
    target: 'Track render trends for top UI components',
    automation: 'React Profiler instrumentation + dashboard metrics'
  }
] as const;

export function App(): JSX.Element {
  const metrics = useMetricsSnapshot();

  return (
    <main className="container">
      <header>
        <h1>Code Quality & Automation Goal Tracker (React)</h1>
        <p>
          Production-style React starter with advanced linting, optimized bundling, render monitoring,
          and automated CI/CD quality gates.
        </p>
      </header>

      <section className="grid">
        {goals.map((goal) => (
          <GoalCard key={goal.label} {...goal} />
        ))}
      </section>

      <section className="metrics">
        <div className="metrics-head">
          <h2>Live Component Metrics</h2>
          <button type="button" onClick={resetMetrics}>
            Reset Metrics
          </button>
        </div>
        <pre>{JSON.stringify(metrics, null, 2)}</pre>
      </section>
    </main>
  );
}
