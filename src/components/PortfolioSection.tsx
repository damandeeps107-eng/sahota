import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ArchitecturalProject,
  PROJECTS,
  ProjectCategory,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface PortfolioSectionProps {
  onSelectProject: (project: ArchitecturalProject) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Elevations', 'Interiors', 'Floor Plans'];

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="border-b border-[#E3DDD2] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 border-b border-[#E3DDD2] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2.5">
            <p className="text-sm font-medium text-[#8A6B2F]">Selected Works</p>
            <h2
              className="font-display text-3xl font-semibold tracking-tight text-[#141413] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Residences, elevations, and crafted interiors.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-sm bg-[#EFECE5] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-sm'
                      : 'text-[#5F5A51] hover:text-[#141413]'
                  }`}
                >
                  {category}
                  <span className="tabular-nums ml-1.5 text-[#5F5A51]/80">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-[#5F5A51]" aria-live="polite">
          Showing <span className="tabular-nums">{filteredProjects.length}</span>{' '}
          {filteredProjects.length === 1 ? 'project' : 'projects'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ' across all disciplines'}
        </p>

        {/* Balanced architectural monograph grid */}
        <div
          data-testid="portfolio-grid"
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#E3DDD2] bg-[#F7F5F0] text-left transition-colors hover:border-[#8A6B2F] focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DB]">
                <StudioImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#5F5A51]">
                      {project.category} · {project.location}, {project.state} ·{' '}
                      <span className="tabular-nums">{project.year}</span>
                    </p>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#5F5A51] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8A6B2F]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#141413] group-hover:text-[#8A6B2F]">
                    {project.title}
                  </h3>

                  <p className="line-clamp-2 text-sm leading-relaxed text-[#5F5A51]">
                    {project.summary}
                  </p>
                </div>

                <p className="border-t border-[#E3DDD2] pt-3 text-xs font-medium text-[#141413]">
                  {project.plotSize} · {project.facing}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
