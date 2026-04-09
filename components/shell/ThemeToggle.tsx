'use client';

import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Hydration safety
  useEffect(() => {
    setMounted(true);
    const hasLightClass = document.documentElement.classList.contains('light');
    setIsDark(!hasLightClass);
  }, []);

  const toggle = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('light');
    } else {
      html.classList.remove('light');
    }
    setIsDark(!isDark);
  };

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      className="w-full px-2 py-1.5 rounded text-xs font-mono bg-term-border/20 hover:bg-term-border/40 transition-colors duration-fast flex items-center gap-2 text-term-fg/80 hover:text-term-fg"
      aria-label="Toggle theme"
    >
      <span>{isDark ? '🌙' : '☀️'}</span>
      <span>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}
