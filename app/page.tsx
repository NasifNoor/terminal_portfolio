'use client';

import { useEffect } from 'react';
import { usePortfolioStore } from '@/lib/store';

export default function Home() {
  const setBreadcrumbs = usePortfolioStore((state) => state.setBreadcrumbs);

  useEffect(() => {
    setBreadcrumbs(['nasif-hasan']);
  }, [setBreadcrumbs]);

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6" data-region="home-page">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-mono font-bold text-term-accent mb-4">
          nasif-hasan/portfolio
        </h1>
        <p className="text-lg md:text-xl text-term-fg/80 mb-3">
          Frontend architect • Performance engineer • Creative developer
        </p>
        <p className="text-sm md:text-base text-term-fg/60 mb-8">
          M.Sc. in CSE • 4+ years building with React, Next.js, TypeScript
        </p>
        <p className="text-xs md:text-sm text-term-fg/50 font-mono">
          💡 Tip: Press <span className="text-term-accent">Cmd+K</span> to explore projects, download resume, and more
        </p>
      </div>
    </main>
  );
}
