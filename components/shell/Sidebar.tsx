'use client';

import React, { Suspense } from 'react';
import MetricsPanel from '@/components/performance/MetricsPanel';
import ThemeToggle from './ThemeToggle';

function SidebarSkeleton() {
  return (
    <div className="px-3 py-2 space-y-2">
      <div className="h-4 bg-term-border/20 rounded w-24 animate-pulse" />
      <div className="h-3 bg-term-border/20 rounded w-32 animate-pulse" />
    </div>
  );
}

export default function Sidebar() {
  return (
    <div className="flex flex-col overflow-auto" data-region="devtools">
      {/* Metrics Header */}
      <div className="px-3 py-2 border-b border-term-border bg-term-bg/75">
        <h2 className="text-xs uppercase tracking-wider text-term-fg/70 font-mono font-semibold">
          DevTools
        </h2>
      </div>

      {/* Performance Metrics */}
      <div className="flex-1 overflow-auto space-y-3 p-3">
        <Suspense fallback={<SidebarSkeleton />}>
          <MetricsPanel />
        </Suspense>

        {/* Settings Section */}
        <div className="pt-4 border-t border-term-border">
          <div className="text-xs uppercase tracking-wider text-term-fg/70 font-mono font-semibold mb-2">
            Settings
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-3 py-2 border-t border-term-border text-xs text-term-fg/50 font-mono">
        <p>Updates in real-time</p>
        <p className="text-term-fg/30 text-xs mt-1">
          Powered by web-vitals
        </p>
      </div>
    </div>
  );
}
