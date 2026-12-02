import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, FolderGit2, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

type FilterOption = 'All' | 'AI & Accessibility' | 'Web Development' | 'E-Commerce';

const FILTER_OPTIONS: FilterOption[] = ['All', 'AI & Accessibility', 'Web Development', 'E-Commerce'];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalNotice, setModalNotice] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.filterGroup === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setModalNotice(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const handleOpenProject = (project: ProjectItem, focusSourceNotice = false) => {
    setSelectedProject(project);
    if (focusSourceNotice && !project.repoUrl) {
      setModalNotice(
        'Repository URL is not linked yet. Add your GitHub repository link in src/data/portfolio.ts when ready.'
      );
    } else {
      setModalNotice(null);
    }
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
                Selected Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance mb-3">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-[#A0A9BC]">
                Practical applications built to explore accessibility, full-stack workflows, and interactive user experiences.
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#101729] hairline-border self-start lg:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF] ${
                      isActive
                        ? 'bg-[#5B8CFF] text-[#F5F7FF]'
                        : 'text-[#A0A9BC] hover:text-[#F5F7FF] hover:bg-[#080B16]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Responsive 2-column Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="group h-full rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/45 transition-all duration-200 overflow-hidden flex flex-col">
                {/* Project Preview Image */}
                <div className="relative aspect-video bg-[#080B16] overflow-hidden border-b border-[rgba(148,173,255,0.12)]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#101729] to-[#080B16] p-6 text-center">
                      <Code2 className="w-8 h-8 text-[#5B8CFF]" />
                      <span className="font-display text-base font-semibold text-[#F5F7FF]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101729]/80 to-transparent"
                  />
                </div>

                {/* Project Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    {/* Clean unboxed category metadata */}
                    <p className="text-xs font-medium text-[#5B8CFF] mb-2">
                      {project.category}
                    </p>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FF] tracking-tight mb-3">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-[1.7] text-[#A0A9BC] mb-5">
                      {project.description}
                    </p>

                    {/* Project Highlights (SignBridge) */}
                    {project.highlights && project.highlights.length > 0 && (
                      <div className="mb-5 pt-4 border-t border-[rgba(148,173,255,0.1)]">
                        <p className="text-xs font-semibold text-[#F5F7FF] mb-2.5">Key Highlights</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                          {project.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#A0A9BC]">
                              <CheckCircle2 className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div>
                    {/* Clean unboxed technology list with typographic separators */}
                    <div className="pt-4 pb-5 border-t border-[rgba(148,173,255,0.1)]">
                      {project.technologies.length > 0 ? (
                        <p className="font-mono text-xs text-[#CBD5EC] flex flex-wrap items-center gap-x-2 gap-y-1">
                          {project.technologies.map((tech, idx) => (
                            <span key={tech} className="inline-flex items-center gap-2">
                              <span>{tech}</span>
                              {idx < project.technologies.length - 1 && (
                                <span aria-hidden="true" className="text-[#5B8CFF]/60">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </p>
                      ) : (
                        <p className="font-mono text-xs text-[#A0A9BC]">
                          {project.technologyNote || 'Implementation details available on request'}
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF]"
                        >
                          View Project
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenProject(project, false)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF]"
                        >
                          View Project
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      )}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#F5F7FF] bg-[#080B16] hover:bg-[#141D33] hairline-border rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
                        >
                          <FolderGit2 className="w-4 h-4 text-[#9B7BFF]" />
                          View Source Code
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenProject(project, true)}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#CBD5EC] bg-[#080B16] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/40 hairline-border rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
                        >
                          <FolderGit2 className="w-4 h-4 text-[#9B7BFF]" />
                          View Source Code
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080B16]/85 backdrop-blur-md"
          onClick={() => {
            setSelectedProject(null);
            setModalNotice(null);
          }}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#101729] hairline-border-strong overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[rgba(148,173,255,0.14)]">
              <div>
                <p className="text-xs font-medium text-[#5B8CFF]">{selectedProject.category}</p>
                <h3 id="project-modal-title" className="font-display text-xl font-bold text-[#F5F7FF]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setModalNotice(null);
                }}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#080B16] hairline-border text-[#A0A9BC] hover:text-[#F5F7FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="aspect-video rounded-xl overflow-hidden bg-[#080B16] hairline-border">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} showcase`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#A0A9BC] text-sm">
                    {selectedProject.title}
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#CBD5EC]">
                {selectedProject.description}
              </p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#F5F7FF] mb-2">
                    Project Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm text-[#A0A9BC]">
                        <CheckCircle2 className="w-4 h-4 text-[#5B8CFF] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-[rgba(148,173,255,0.12)]">
                <p className="text-xs font-semibold text-[#F5F7FF] mb-1">Technologies</p>
                <p className="font-mono text-xs text-[#A0A9BC]">
                  {selectedProject.technologies.length > 0
                    ? selectedProject.technologies.join(' · ')
                    : selectedProject.technologyNote || 'To be finalized'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#080B16] hairline-border text-xs sm:text-sm text-[#A0A9BC]">
                {modalNotice ? (
                  <p className="text-[#CBD5EC]">{modalNotice}</p>
                ) : (
                  <p>
                    Live demo and source repository links are configured as placeholders until deployment URLs are added in{' '}
                    <code className="font-mono text-[#5B8CFF]">src/data/portfolio.ts</code>.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
