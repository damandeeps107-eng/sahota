import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ArchitecturalProject } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ProjectLightboxProps {
  project: ArchitecturalProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onDiscussSimilar: (project: ArchitecturalProject) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onNavigate,
  onDiscussSimilar,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/85 p-3 sm:p-6 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-[#F7F5F0] shadow-2xl lg:flex-row">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#141413]/80 text-white transition-colors hover:bg-[#8A6B2F] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Viewer */}
        <div className="relative bg-[#141413] lg:w-[58%]">
          <div className="aspect-[4/3] w-full lg:h-full lg:aspect-auto">
            <StudioImage
              src={project.image}
              alt={project.imageAlt}
              loading="eager"
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#141413]/80 text-white transition-colors hover:bg-[#8A6B2F]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#141413]/80 text-white transition-colors hover:bg-[#8A6B2F]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Project Details Pane */}
        <div className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto p-6 sm:p-8">
          <div className="space-y-5">
            <div className="space-y-2 pr-8">
              <p className="text-xs font-medium text-[#8A6B2F]">
                {project.category} · {project.style} · {project.year}
              </p>
              <h2
                id="lightbox-title"
                className="font-display text-3xl font-semibold tracking-tight text-[#141413]"
              >
                {project.title}
              </h2>
              <p className="text-sm font-medium text-[#5F5A51]">
                {project.location}, {project.state}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#5F5A51]">{project.summary}</p>

            {/* Key Specifications Grid */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-y border-[#E3DDD2] py-4 text-xs">
              <div>
                <dt className="font-medium text-[#5F5A51]">Plot Area</dt>
                <dd className="mt-0.5 font-semibold text-[#141413]">{project.plotSize}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#5F5A51]">Built-Up Area</dt>
                <dd className="tabular-nums mt-0.5 font-semibold text-[#141413]">
                  {project.builtUpArea}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[#5F5A51]">Vastu Orientation</dt>
                <dd className="mt-0.5 font-semibold text-[#141413]">{project.facing}</dd>
              </div>
              <div>
                <dt className="font-medium text-[#5F5A51]">Configuration</dt>
                <dd className="mt-0.5 font-semibold text-[#141413]">{project.floors}</dd>
              </div>
            </dl>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold text-[#141413]">Key Architectural Notes</h3>
              <ul className="space-y-1.5 text-sm text-[#5F5A51]">
                {project.highlights.map((note) => (
                  <li key={note} className="leading-relaxed">
                    — {note}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#5F5A51]">
              <span className="font-semibold text-[#141413]">Deliverables:</span>{' '}
              {project.deliverables.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onDiscussSimilar(project)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#8A6B2F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#735825]"
            >
              Discuss Similar Project
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#E3DDD2] bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] transition-colors hover:bg-[#EFECE5]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
