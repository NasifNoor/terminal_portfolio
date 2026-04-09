'use client';

import React, { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { usePortfolioStore } from '@/lib/store';
import { getProjectBySlug } from '@/lib/projects';
import LighthouseCard from '@/components/performance/LighthouseCard';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  const setBreadcrumbs = usePortfolioStore((state) => state.setBreadcrumbs);

  useEffect(() => {
    if (project) {
      setBreadcrumbs(['nasif-Hasan', 'projects', project.title]);
    }
  }, [project, setBreadcrumbs]);

  if (!project) {
    return (
      <div className="flex-1 overflow-auto p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-mono text-term-accent mb-2">
            Project not found
          </h1>
          <p className="text-term-fg/70">The project you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6" data-region="project-detail">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-mono font-bold text-term-accent">
            {project.title}
          </h1>
          <span className="text-sm font-mono text-term-fg/50">{project.year}</span>
        </div>
        <p className="text-lg text-term-fg/80 max-w-2xl">
          {project.description}
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Information (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Role & Year */}
          <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
            <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-3">
              Role
            </h3>
            <p className="text-lg text-term-fg">{project.role}</p>
          </div>

          {/* Tech Stack */}
          <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
            <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-3">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-sm font-mono bg-term-accent/20 text-term-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
            <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-3">
              Challenges
            </h3>
            <ul className="space-y-2">
              {project.challenges.map((challenge, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm text-term-fg/80 leading-relaxed"
                >
                  <span className="text-term-accent flex-shrink-0 mt-1">▸</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
            <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-3">
              Outcomes
            </h3>
            <ul className="space-y-2">
              {project.outcomes.map((outcome, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-sm text-term-fg/80 leading-relaxed"
                >
                  <span className="text-term-accent flex-shrink-0 mt-1">✓</span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column - Metrics (1/3) */}
        <div className="space-y-6">
          {/* Lighthouse Metrics */}
          <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
            <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-4">
              Performance Snapshot
            </h3>
            <div className="space-y-3">
              {Object.entries(project.lighthouseMetrics).map(([metric, score]) => {
                const label = metric
                  .replace(/([A-Z])/g, ' $1')
                  .trim()
                  .split(' ')
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(' ');

                const color = score >= 90 ? 'text-green-400' : score >= 75 ? 'text-yellow-400' : 'text-red-400';

                return (
                  <div key={metric}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-mono text-term-fg/70">
                        {label}
                      </span>
                      <span className={`font-mono font-bold ${color}`}>
                        {score}
                      </span>
                    </div>
                    <div className="w-full bg-term-border/30 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-full ${color.replace('text-', 'bg-')}`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Links (if available) */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="border border-term-border rounded-lg p-4 bg-term-bg/50">
              <h3 className="text-xs uppercase tracking-wider font-mono text-term-fg/70 mb-3">
                Links
              </h3>
              <div className="space-y-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-mono text-term-accent hover:text-term-accent/80 transition-colors"
                  >
                    → Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-mono text-term-accent hover:text-term-accent/80 transition-colors"
                  >
                    → GitHub Repo
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
