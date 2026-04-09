'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { usePortfolioStore } from '@/lib/store';

interface CommandItem {
  id: string;
  label: string;
  description: string;
  action: () => void;
  category: 'navigation' | 'action';
}

const COMMANDS: CommandItem[] = [
  {
    id: 'home',
    label: 'Home',
    description: 'Back to home',
    category: 'navigation',
    action: () => {},
  },
  {
    id: 'projects',
    label: 'Projects',
    description: 'View all projects',
    category: 'navigation',
    action: () => {},
  },
  {
    id: 'about',
    label: 'About',
    description: 'Learn about me',
    category: 'navigation',
    action: () => {},
  },
  {
    id: 'github',
    label: 'GitHub',
    description: 'Open GitHub profile',
    category: 'action',
    action: () => {
      window.open('https://github.com', '_blank');
    },
  },
  {
    id: 'twitter',
    label: 'Twitter',
    description: 'Follow on X/Twitter',
    category: 'action',
    action: () => {
      window.open('https://twitter.com', '_blank');
    },
  },
  {
    id: 'email',
    label: 'Email',
    description: 'Copy email to clipboard',
    category: 'action',
    action: () => {
      navigator.clipboard.writeText('nasif@example.com');
    },
  },
  {
    id: 'resume',
    label: 'Resume',
    description: 'Download resume (PDF)',
    category: 'action',
    action: () => {
      const link = document.createElement('a');
      link.href = '/M. Nasif Hasan Noor.pdf';
      link.download = 'M. Nasif Hasan Noor.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
  },
];

export default function CommandPalette() {
  const router = useRouter();
  const setCommandPaletteOpen = usePortfolioStore(
    (state) => state.setCommandPaletteOpen
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [filtered, setFiltered] = useState<CommandItem[]>(COMMANDS);

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Execute command handler
  const executeCommand = useCallback(
    (cmd: CommandItem) => {
      switch (cmd.id) {
        case 'home':
          router.push('/');
          break;
        case 'projects':
          router.push('/projects');
          break;
        case 'about':
          router.push('/about');
          break;
        default:
          cmd.action();
      }
      setCommandPaletteOpen(false);
    },
    [router, setCommandPaletteOpen]
  );

  // Keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        return;
      }

      // Arrow keys for selection
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prevIdx) => (prevIdx + 1) % filtered.length);
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prevIdx) => (prevIdx - 1 + filtered.length) % filtered.length);
        return;
      }

      // Enter to execute
      if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = filtered[selectedIdx];
        if (cmd) {
          executeCommand(cmd);
        }
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, selectedIdx, setCommandPaletteOpen, executeCommand]);

  // Filter search
  useEffect(() => {
    const query = search.toLowerCase();
    const matches = COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(query) ||
        cmd.description.toLowerCase().includes(query)
    );
    setFiltered(matches.length ? matches : COMMANDS);
    setSelectedIdx(0);
  }, [search]);

  return (
    <div
      className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm flex items-center justify-center"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-term-bg border border-term-border rounded-lg shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="border-b border-term-border p-3">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search commands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-term-fg font-mono text-sm outline-none placeholder-term-fg/40"
          />
        </div>

        {/* Commands List */}
        <div className="max-h-96 overflow-auto">
          {filtered.map((cmd, idx) => (
            <button
              key={cmd.id}
              onClick={() => executeCommand(cmd)}
              onMouseEnter={() => setSelectedIdx(idx)}
              className={`w-full px-4 py-2 text-left text-sm font-mono transition-colors ${
                idx === selectedIdx
                  ? 'bg-term-accent/20 text-term-accent'
                  : 'text-term-fg/70 hover:text-term-fg'
              }`}
            >
              <div>{cmd.label}</div>
              <div className="text-xs text-term-fg/50">{cmd.description}</div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-term-border px-3 py-2 text-xs text-term-fg/50 font-mono bg-term-bg/50">
          <span className="mr-4">↑↓ Navigate</span>
          <span className="mr-4">⏎ Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
