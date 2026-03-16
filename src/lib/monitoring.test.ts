import {
  getComponentMetric,
  getMetricsSnapshot,
  recordProfilerMetric,
  resetMetrics,
  subscribeToMetrics
} from './monitoring';

describe('monitoring', () => {
  beforeEach(() => {
    resetMetrics();
  });

  it('tracks component render metrics over time', () => {
    const first = recordProfilerMetric('GoalCard', 4);
    const second = recordProfilerMetric('GoalCard', 6);

    expect(first.renders).toBe(1);
    expect(second.renders).toBe(2);
    expect(second.avgRenderTimeMs).toBe(5);
    expect(second.lastRenderTimeMs).toBe(6);

    const metric = getComponentMetric('GoalCard');
    expect(metric?.renders).toBe(2);
  });

  it('notifies subscribers when metrics update', () => {
    let updates = 0;
    const unsubscribe = subscribeToMetrics(() => {
      updates += 1;
    });

    recordProfilerMetric('GoalCard', 3);
    recordProfilerMetric('GoalCard', 2);
    unsubscribe();

    expect(updates).toBe(2);
    expect(getMetricsSnapshot()).toHaveLength(1);
  });
});
