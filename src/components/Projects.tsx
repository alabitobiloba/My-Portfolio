import { useState, useEffect } from 'react';
import { ExternalLink, Github, ArrowUpRight, X, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

type FilterType = 'all' | 'live' | 'upcoming';

function UpcomingConceptVisual({ variant, title }: { variant?: ProjectItem['mockupVariant']; title: string }) {
  return (
    <div
      aria-label={`${title} interface preview`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0A0D10] p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,107,26,0.16),_transparent_55%),radial-gradient(circle_at_bottom_left,_rgba(16,124,16,0.18),_transparent_55%)]"
      />

      {/* Minimal Wireframe Top Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#1E242B] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#FF6B1A]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[#D1D7DD]">{title}</span>
        </div>
        <span className="font-mono text-[11px] text-[#FF8A47]">Concept Preview</span>
      </div>

      {/* Bespoke Inline Interface Preview per Variant */}
      <div className="relative z-10 my-auto py-4">
        {variant === 'esports' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-lg border border-[#222930] bg-[#101419] px-3.5 py-2.5 text-xs">
              <span className="font-semibold text-white">Lagos Apex</span>
              <span className="font-mono tabular-nums text-[#45D645]">2 : 1</span>
              <span className="font-medium text-[#9BA3AC]">Ilorin United</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#222930] bg-[#101419] px-3.5 py-2.5 text-xs">
              <span className="font-semibold text-white">Greenline Five</span>
              <span className="font-mono tabular-nums text-[#FF8A47]">19:00 WAT</span>
              <span className="font-medium text-[#9BA3AC]">Orbit Esports</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-2 rounded-sm bg-[#107C10]" />
              <div className="h-2 rounded-sm bg-[#252C34]" />
              <div className="h-2 rounded-sm bg-[#FF6B1A]" />
            </div>
          </div>
        )}

        {variant === 'finance' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#20272E] bg-[#101419] p-3">
                <p className="text-[11px] text-[#8D96A0]">Monthly Budget</p>
                <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#45D645]">
                  NGN 120,000
                </p>
              </div>
              <div className="rounded-lg border border-[#20272E] bg-[#101419] p-3">
                <p className="text-[11px] text-[#8D96A0]">Allocated</p>
                <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#FF8A47]">
                  NGN 74,500
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-sm bg-[#1B2128]">
                <div className="h-full w-3/5 bg-[#107C10]" />
              </div>
              <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#8D96A0]">
                <span>Textbooks & Data</span>
                <span>62%</span>
              </div>
            </div>
          </div>
        )}

        {variant === 'scheduler' && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { day: 'MON', code: 'CSC 301', time: '09:00', accent: 'text-[#45D645]' },
              { day: 'WED', code: 'CSC 315', time: '11:00', accent: 'text-[#FF8A47]' },
              { day: 'FRI', code: 'SWE 304', time: '14:00', accent: 'text-[#45D645]' },
            ].map((slot) => (
              <div
                key={slot.code}
                className="rounded-lg border border-[#20272E] bg-[#101419] p-3"
              >
                <p className="font-mono text-[10px] text-[#8D96A0]">{slot.day}</p>
                <p className={`mt-1.5 font-mono text-xs font-semibold ${slot.accent}`}>
                  {slot.code}
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#C6CDD4]">
                  {slot.time}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#8D96A0]">
        <span>Planned Architecture</span>
        <span className="font-mono text-[#FF8A47]">Roadmap</span>
      </div>
    </div>
  );
}

function ProjectCardMedia({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  if (project.category === 'upcoming') {
    return <UpcomingConceptVisual variant={project.mockupVariant} title={project.title} />;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E180F] via-[#0B0D10] to-[#1A1008] p-6 text-center">
      <Layers className="h-10 w-10 text-[#45D645]" aria-hidden="true" />
      <p className="mt-3 font-display text-base font-semibold text-white">{project.title}</p>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  const liveCount = PROJECTS.filter((p) => p.category === 'live').length;
  const upcomingCount = PROJECTS.filter((p) => p.category === 'upcoming').length;

  return (
    <section id="projects" className="border-t border-[#161A1F] bg-[#080A0C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filter Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#45D645]">Selected Works & Roadmap</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Projects built and deployed on GitHub, plus upcoming builds.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BA3AC]">
              Explore my live web applications from{' '}
              <a
                href="https://github.com/alabitobiloba"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#107C10] underline-offset-4 hover:text-[#45D645]"
              >
                github.com/alabitobiloba
              </a>{' '}
              alongside upcoming frontend concepts currently in design.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#1E242B] bg-[#0D1014] p-1 lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                filter === 'all' ? 'bg-[#107C10] text-white' : 'text-[#9BA3AC] hover:text-white'
              }`}
            >
              All Projects ({PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('live')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                filter === 'live' ? 'bg-[#107C10] text-white' : 'text-[#9BA3AC] hover:text-white'
              }`}
            >
              Live on GitHub ({liveCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('upcoming')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                filter === 'upcoming'
                  ? 'bg-[#FF6B1A] text-[#060708]'
                  : 'text-[#9BA3AC] hover:text-white'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
          </div>
        </div>

        {/* Responsive Project Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFeatured = filter === 'all' && index === 0;
            const isUpcoming = project.category === 'upcoming';

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1D232A] bg-[#0B0E11] hover:border-[#2E3843] transition-colors duration-200 ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* 4:3 or Wide Media Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`relative block w-full overflow-hidden border-b border-[#181E24] bg-[#07090B] text-left ${
                      isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectCardMedia project={project} />
                  </button>

                  <div className="p-6">
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      <span className={isUpcoming ? 'text-[#FF8A47]' : 'text-[#45D645]'}>
                        {isUpcoming ? 'Upcoming Concept' : 'Live on GitHub'}
                      </span>
                      <span className="text-[#4B535D]" aria-hidden="true">·</span>
                      <span className="text-[#9BA3AC]">{project.primaryLanguage}</span>
                      <span className="text-[#4B535D]" aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#8D96A0]">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-[#45D645] transition-colors"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#B0B8C0]">
                      {project.summary}
                    </p>

                    <p className="mt-4 text-xs font-medium text-[#8D96A0]">
                      {project.stack.join('  ·  ')}
                    </p>
                  </div>
                </div>

                {/* Direct Project Links Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#181E24] px-6 py-4">
                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#45D645] hover:text-[#6EE76E] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#C6CDD4] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isUpcoming ? 'GitHub Profile' : 'Source Code'}</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#FF8A47] hover:text-[#FFA36E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Project Detail / Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#242B33] bg-[#0B0E11] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1A2026] px-6 py-4">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span
                  className={
                    selectedProject.category === 'upcoming'
                      ? 'text-[#FF8A47]'
                      : 'text-[#45D645]'
                  }
                >
                  {selectedProject.category === 'upcoming'
                    ? 'Upcoming Concept'
                    : 'Live on GitHub'}
                </span>
                <span className="text-[#4B535D]" aria-hidden="true">·</span>
                <span className="text-[#9BA3AC]">{selectedProject.primaryLanguage}</span>
              </div>

              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#232A32] bg-[#101418] text-white hover:border-[#FF6B1A] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#1A2026] bg-[#060708]">
              <ProjectCardMedia project={selectedProject} />
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#C6CDD4]">
                {selectedProject.details}
              </p>

              <div className="mt-6 border-t border-[#1A2026] pt-5">
                <p className="text-xs font-semibold text-[#8D96A0]">Key Engineering Highlights</p>
                <ul className="mt-3 space-y-2 text-sm text-[#D5DCE2]">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-mono text-[#45D645]" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1A2026] pt-6">
                <p className="text-xs font-medium text-[#9BA3AC]">
                  Stack: {selectedProject.stack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#2B333C] bg-[#11151A] px-4 py-2 text-sm font-semibold text-white hover:border-[#FF6B1A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {selectedProject.category === 'upcoming' ? 'Follow on GitHub' : 'View Code'}
                      </span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#107C10] px-5 py-2 text-sm font-semibold text-white hover:bg-[#169616] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
