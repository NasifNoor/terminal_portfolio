'use client';

import React from 'react';
import Link from 'next/link';
import { usePortfolioStore } from '@/lib/store';

export default function Breadcrumb() {
  const breadcrumbs = usePortfolioStore((state) => state.navigation.breadcrumbs);

  return (
    <nav
      className="flex items-center gap-1 text-sm font-mono text-term-fg"
      aria-label="Breadcrumb"
    >
      {breadcrumbs.map((crumb, idx) => {
        const isLast = idx === breadcrumbs.length - 1;

        // Generate href based on breadcrumb position
        let href = '/';
        if (idx === 1) {
          if (crumb.toLowerCase() === 'projects') href = '/projects';
          if (crumb.toLowerCase() === 'about') href = '/about';
        } else if (idx >= 2) {
          // Project detail page - use the crumb as slug
          const projectSlug = crumb.toLowerCase().replace(/\s+/g, '-');
          href = `/projects/${projectSlug}`;
        }

        return (
          <React.Fragment key={`${crumb}-${idx}`}>
            {!isLast && (
              <>
                <Link
                  href={href}
                  className="text-term-accent hover:text-term-accent/80 transition-colors duration-fast"
                >
                  {crumb}
                </Link>
                <span className="text-term-border/70 mx-0.5">/</span>
              </>
            )}
            {isLast && <span className="text-term-fg/80">{crumb}</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
