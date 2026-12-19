import { useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'IoT & Hardware',
  'AI & Voice',
  'Full-Stack Web',
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectItem['category']>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-slate-200/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-600">
              Featured Projects
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Selected Engineering Work
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Practical systems spanning energy harvesting, multilingual voice AI,
              campus web platforms, and automated sensor control.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'border border-violet-500/40 bg-violet-500/15 text-violet-700'
                      : 'border border-slate-200 bg-slate-100/80 text-slate-600 hover:border-violet-300/60 hover:text-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <TiltCard
              key={project.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-[11px] text-fuchsia-700">
                    <Sparkles className="h-3 w-3" />
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-violet-600">{project.subtitle}</p>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {project.description}
                </p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="mt-4 flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-900"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-600 transition-colors hover:text-violet-700"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
