'use client';

import React, { ReactNode, useEffect } from 'react';
import Breadcrumb from './Breadcrumb';
import Sidebar from './Sidebar';
import CommandPalette from '@/components/command-palette/CommandPalette';
import { usePortfolioStore } from '@/lib/store';

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const isCommandPaletteOpen = usePortfolioStore(
    (state) => state.isCommandPaletteOpen
  );
  const setCommandPaletteOpen = usePortfolioStore(
    (state) => state.setCommandPaletteOpen
  );

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K on Mac, Ctrl+K on Windows
      const isTrigger = (e.metaKey || e.ctrlKey) && e.key === 'k';

      if (isTrigger) {
        e.preventDefault(); // Block browser default (search bar)
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  return (
    <div
      className="relative h-screen flex flex-col bg-term-bg text-term-fg"
      data-region="app-shell"
    >
      {/* Header with Breadcrumb */}
      <header
        className="border-b border-term-border px-4 py-2 flex items-center justify-between bg-term-bg/95 backdrop-blur-sm sticky top-0 z-10"
        data-region="header"
      >
        <Breadcrumb />
        <div className="text-xs text-term-fg/60 font-mono">
          Terminal Mode
        </div>
      </header>

      {/* Main Layout: Content + Sidebar */}
      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        {/* Main Content Area */}
        <main
          className="flex-1 overflow-auto flex flex-col"
          data-region="main-content"
        >
          {children}
        </main>

        {/* DevTools Sidebar (right) - hidden on mobile */}
        <aside
          className="hidden md:flex w-80 border-l border-term-border bg-term-bg/50 backdrop-blur-sm flex-col"
          data-region="sidebar"
        >
          <Sidebar />
        </aside>
      </div>

      {/* Command Palette (overlay) */}
      {isCommandPaletteOpen && <CommandPalette />}

      {/* Status Bar */}
      <footer
        className="border-t border-term-border px-4 py-1 text-xs text-term-fg/50 font-mono flex justify-between bg-term-bg/95"
        data-region="status-bar"
      >
        <span>Ready</span>
        <span>Cmd+K to search</span>
      </footer>
    </div>
  );
}
