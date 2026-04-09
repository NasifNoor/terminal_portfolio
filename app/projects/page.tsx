'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePortfolioStore } from '@/lib/store';
import { PROJECTS } from '@/lib/projects';

export default function ProjectsPage() {
  const setBreadcrumbs = usePortfolioStore((state) => state.setBreadcrumbs);

  useEffect(() => {
    setBreadcrumbs(['nasif-hasan', 'projects']);
  }, [setBreadcrumbs]);

  return (
    <div className="flex-1 overflow-auto p-6" data-region="projects-page">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-mono font-bold text-term-accent mb-2">
          Projects
        </h1>
        <p className="text-term-fg/70">
          Enterprise applications built with modern tech stack
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PROJECTS.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="group"
          >
            <div
              className="border border-term-border rounded-lg p-4 h-full hover:bg-term-accent/10 hover:border-term-accent transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Title */}
              <h2 className="text-lg font-mono font-semibold text-term-fg group-hover:text-term-accent transition-colors mb-2">
                {project.title}
              </h2>

              {/* Description */}
              <p className="text-sm text-term-fg/70 mb-3 flex-1">
                {project.description}
              </p>

              {/* Stack Pills */}
              <div className="flex flex-wrap gap-1 mb-3">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded bg-term-border/30 text-term-fg/60"
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded bg-term-border/30 text-term-fg/60">
                    +{project.stack.length - 3}
                  </span>
                )}
              </div>

              {/* Year */}
              <div className="text-xs text-term-fg/50 font-mono">
                {project.year}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
