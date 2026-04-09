'use client';

import React, { useEffect } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { onCLS, onLCP, onINP } from 'web-vitals';

export default function MetricsPanel() {
  const { webVitals, updateWebVitals } = usePortfolioStore((state) => ({
    webVitals: state.webVitals,
    updateWebVitals: state.updateWebVitals,
  }));

  useEffect(() => {
    // Collect Core Web Vitals
    const handleMetric = (metric: any) => {
      updateWebVitals({
        [metric.name.toLowerCase()]: Math.round(metric.value),
      });
    };

    onLCP(handleMetric);
    onCLS(handleMetric);
    onINP(handleMetric);
  }, [updateWebVitals]);

  const formatMetric = (name: string, value?: number) => {
    if (value === undefined) return '—';
    if (name === 'CLS') return value.toFixed(3);
    return `${value}ms`;
  };

  const getStatus = (name: string, value?: number) => {
    if (value === undefined) return 'pending';
    // Core Web Vitals thresholds
    if (name === 'LCP') return value <= 2500 ? 'good' : value <= 4000 ? 'fair' : 'poor';
    if (name === 'INP') return value <= 200 ? 'good' : value <= 500 ? 'fair' : 'poor';
    if (name === 'CLS') return value <= 0.1 ? 'good' : value <= 0.25 ? 'fair' : 'poor';
    return 'unknown';
  };

  const statusColor: Record<string, string> = {
    good: 'text-term-success',
    fair: 'text-term-warning',
    poor: 'text-term-error',
    pending: 'text-term-fg/50',
    unknown: 'text-term-fg/50',
  };

  const metrics = [
    { name: 'LCP', value: webVitals.lcp, label: 'Largest Contentful Paint' },
    { name: 'INP', value: webVitals.inp, label: 'Interaction to Next Paint' },
    { name: 'CLS', value: webVitals.cls, label: 'Cumulative Layout Shift' },
  ];

  return (
    <div className="border border-term-border rounded bg-term-bg/50 p-3 space-y-2">
      <h3 className="text-xs uppercase tracking-wider text-term-fg/70 font-mono font-semibold mb-2">
        Core Web Vitals
      </h3>
      {metrics.map(({ name, value, label }) => {
        const status = getStatus(name, value);
        return (
          <div key={name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-term-fg/80">{label}</span>
              <span className={`font-mono font-semibold ${statusColor[status]}`}>
                {formatMetric(name, value)}
              </span>
            </div>
            <div className="h-1 bg-term-border/20 rounded overflow-hidden">
              <div
                className={`h-full transition-all duration-fast ${
                  status === 'good'
                    ? 'bg-term-success'
                    : status === 'fair'
                      ? 'bg-term-warning'
                      : status === 'poor'
                        ? 'bg-term-error'
                        : 'bg-term-border/50'
                }`}
                style={{
                  width: `${value ? Math.min((value / 4000) * 100, 100) : 0}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
