import { useCallback, useSyncExternalStore } from 'react';

import { getComponentMetric, getMetricsSnapshot, subscribeToMetrics } from '../lib/monitoring';

export function useComponentMonitor(componentName: string) {
  const subscribe = useCallback((listener: () => void) => subscribeToMetrics(listener), []);

  const getSnapshot = useCallback(() => getComponentMetric(componentName), [componentName]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useMetricsSnapshot() {
  const subscribe = useCallback((listener: () => void) => subscribeToMetrics(listener), []);

  return useSyncExternalStore(subscribe, getMetricsSnapshot, getMetricsSnapshot);
}
