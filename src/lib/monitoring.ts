export type ComponentMetric = {
  component: string;
  renders: number;
  avgRenderTimeMs: number;
  lastRenderTimeMs: number;
  updatedAt: string;
};

type MetricState = {
  renders: number;
  totalRenderTimeMs: number;
  lastRenderTimeMs: number;
  updatedAt: string;
};

const metrics = new Map<string, MetricState>();
const listeners = new Set<() => void>();

function toMetric(component: string, state: MetricState): ComponentMetric {
  return {
    component,
    renders: state.renders,
    avgRenderTimeMs: Number((state.totalRenderTimeMs / state.renders).toFixed(2)),
    lastRenderTimeMs: Number(state.lastRenderTimeMs.toFixed(2)),
    updatedAt: state.updatedAt
  };
}

function notifySubscribers(): void {
  listeners.forEach((listener) => listener());
}

export function recordProfilerMetric(component: string, actualDurationMs: number): ComponentMetric {
  const previous = metrics.get(component) ?? {
    renders: 0,
    totalRenderTimeMs: 0,
    lastRenderTimeMs: 0,
    updatedAt: new Date().toISOString()
  };

  const next: MetricState = {
    renders: previous.renders + 1,
    totalRenderTimeMs: previous.totalRenderTimeMs + actualDurationMs,
    lastRenderTimeMs: actualDurationMs,
    updatedAt: new Date().toISOString()
  };

  metrics.set(component, next);
  notifySubscribers();

  return toMetric(component, next);
}

export function getComponentMetric(component: string): ComponentMetric | null {
  const state = metrics.get(component);
  if (!state) {
    return null;
  }

  return toMetric(component, state);
}

export function getMetricsSnapshot(): ComponentMetric[] {
  return Array.from(metrics.entries())
    .map(([component, state]) => toMetric(component, state))
    .sort((left, right) => right.renders - left.renders);
}

export function subscribeToMetrics(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function resetMetrics(): void {
  metrics.clear();
  notifySubscribers();
}
