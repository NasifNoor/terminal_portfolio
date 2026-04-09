'use client';

import React, { useEffect } from 'react';
import { usePortfolioStore } from '@/lib/store';

export default function AboutPage() {
  const setBreadcrumbs = usePortfolioStore((state) => state.setBreadcrumbs);

  useEffect(() => {
    setBreadcrumbs(['nasif-hasan', 'about']);
  }, [setBreadcrumbs]);

  return (
    <div className="flex-1 overflow-auto p-6" data-region="about-page">
      <div className="max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-mono font-bold text-term-accent mb-4">
            About Me
          </h1>
        </div>

        {/* Bio */}
        <div className="border border-term-border rounded-lg p-6 bg-term-bg/50 mb-6">
          <h2 className="text-lg font-mono font-semibold text-term-fg mb-4">
            Frontend Engineer
          </h2>
          <p className="text-term-fg/80 leading-relaxed mb-4">
            I&apos;m a Frontend Developer with a Master&apos;s in Computer Science & Engineering
            and 4+ years of professional experience building modern, scalable web
            applications using React, Next.js, TypeScript, and Angular.
          </p>
          <p className="text-term-fg/80 leading-relaxed mb-4">
            Specialized in creating clean, reusable components, integrating RESTful APIs,
            and improving application performance. Experienced in requirement analysis,
            testing, debugging, and delivering high-quality features in agile environments.
          </p>
          <p className="text-term-fg/80 leading-relaxed">
            Passionate about writing maintainable code and continuously exploring modern
            web technologies.
          </p>
        </div>

        {/* Skills */}
        <div className="border border-term-border rounded-lg p-6 bg-term-bg/50 mb-6">
          <h2 className="text-lg font-mono font-semibold text-term-fg mb-4">
            Skills & Expertise
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-mono text-term-accent mb-2">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'Next.js', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material UI'].map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-term-border/30 text-term-fg/70 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono text-term-accent mb-2">State Management</h3>
              <div className="flex flex-wrap gap-2">
                {['Redux', 'Context API', 'Zustand'].map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-term-border/30 text-term-fg/70 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono text-term-accent mb-2">Backend / APIs</h3>
              <div className="flex flex-wrap gap-2">
                {['RESTful APIs', 'FastAPI', 'Spring Boot', 'PostgreSQL', 'MySQL'].map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-term-border/30 text-term-fg/70 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-mono text-term-accent mb-2">CMS & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {['WordPress (Headless)', 'Strapi', 'Git', 'GitHub', 'Postman', 'Figma'].map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-term-border/30 text-term-fg/70 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="border border-term-border rounded-lg p-6 bg-term-bg/50">
          <h2 className="text-lg font-mono font-semibold text-term-fg mb-4">
            Education
          </h2>

          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-mono text-term-accent">
                M.Sc. in CSE
              </h3>
              <p className="text-xs text-term-fg/70">
                PMSCS, Jahangirnagar University (JU) • 2023
              </p>
              <p className="text-xs text-term-fg/60">CGPA: 3.23/4.00</p>
            </div>

            <div>
              <h3 className="text-sm font-mono text-term-accent">
                B.Sc. in CSE
              </h3>
              <p className="text-xs text-term-fg/70">
                American International University-Bangladesh (AIUB) • 2020
              </p>
              <p className="text-xs text-term-fg/60">CGPA: 3.74/4.00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
