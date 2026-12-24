import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { MobileCardSlider } from './MobileCardSlider';
import { SectionHeader } from './SectionHeader';

const PROJECT_FILTERS = ['All', 'Full Stack', 'React.js', 'Django', 'Frontend'];

function ProjectCard({ project, featuredLayout, onOpenModal }) {
  const hasLiveUrl = Boolean(project.liveUrl);
  const hasGithubUrl = Boolean(project.githubUrl);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      className={`glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl ${
        featuredLayout ? 'ring-1 ring-blue-400/30' : ''
      }`}
    >
      {/* Browser-Window Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#070E21]/90 px-3.5 py-2 sm:px-4 sm:py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="max-w-[150px] truncate rounded-md border border-white/10 bg-[#060B18] px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:max-w-[170px] sm:px-2.5 sm:text-[11px]">
          {project.previewSlug}
        </span>
        <span className="font-mono text-[11px] font-semibold text-cyan-400">
          #{project.number}
        </span>
      </div>

      {/* Thumbnail / Replaceable Screenshot Placeholder */}
      <div
        className={`relative overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accentGradient} ${
          featuredLayout ? 'h-36 sm:h-52' : 'h-32 sm:h-40'
        }`}
      >
        {/* Subtle hover gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#060B18]/65 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {project.imagePath ? (
          <img
            src={project.imagePath}
            alt={`${project.title} — ${project.subtitle} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="relative z-10 flex h-full w-full flex-col justify-between p-5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/30 bg-[#060B18]/70 px-2.5 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-sm">
                <Layers className="h-3 w-3" />
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                  <Sparkles className="h-3 w-3" />
                  Featured
                </span>
              )}
            </div>

            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] text-slate-300/90">
                  {project.subtitle}
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                  {project.title}
                </h3>
              </div>
              <span
                title="Screenshot placeholder — replace imagePath in portfolioData.js"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#060B18]/65 text-slate-300"
              >
                <ImageIcon className="h-4 w-4" />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
        <div>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-200 sm:px-2.5 sm:py-1 sm:text-[11px]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-3.5 sm:mt-6 sm:pt-4">
          {hasLiveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 hover:brightness-110"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project, 'demo')}
              className="btn-interactive inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-blue-400/35 bg-blue-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:border-cyan-400/60 hover:bg-blue-500/25"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </button>
          )}

          {hasGithubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-blue-400/40 hover:text-white"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project, 'github')}
              className="btn-interactive inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-blue-400/40 hover:text-white"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              GitHub
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalState, setModalState] = useState(null); // { project, intent }

  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalState(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const standardProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative overflow-x-hidden border-t border-white/5 bg-[#060B18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // PORTFOLIO WORK"
          title="My Projects"
          subtitle="Practical web applications built using React.js, Python, Django, Flask, REST APIs, and relational/cloud databases."
          rightSlot={
            <div className="flex flex-wrap gap-2">
              {PROJECT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activeFilter === filter
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/25'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-blue-400/35 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          }
        />

        {/* Featured Projects (Project 01 & Project 02 prominently displayed) */}
        {featuredProjects.length > 0 && (
          <div className="mb-8">
            <MobileCardSlider
              desktopGridClass="md:grid-cols-2"
              resetKey={`featured-${activeFilter}`}
              ariaLabel="Featured projects"
            >
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  featuredLayout
                  onOpenModal={(proj, intent) =>
                    setModalState({ project: proj, intent })
                  }
                />
              ))}
            </MobileCardSlider>
          </div>
        )}

        {/* Remaining Projects Grid */}
        {standardProjects.length > 0 && (
          <MobileCardSlider
            desktopGridClass="md:grid-cols-2 lg:grid-cols-3"
            resetKey={`standard-${activeFilter}`}
            ariaLabel="More projects"
          >
            {standardProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featuredLayout={false}
                onOpenModal={(proj, intent) =>
                  setModalState({ project: proj, intent })
                }
              />
            ))}
          </MobileCardSlider>
        )}
      </div>

      {/* Accessible Project Details Modal */}
      {modalState && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setModalState(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={() => setModalState(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
                <Code2 className="h-3.5 w-3.5" />
                Project {modalState.project.number} &bull;{' '}
                {modalState.project.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-extrabold text-white"
              >
                {modalState.project.title}
              </h3>
              <p className="mt-1 text-sm text-cyan-300/90">
                {modalState.project.subtitle}
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {modalState.project.description}
            </p>

            {/* Honest Status Notice for Demo / GitHub URL */}
            <div className="mt-5 rounded-xl border border-blue-400/25 bg-blue-500/10 p-4 text-xs leading-relaxed text-slate-200">
              <p className="font-semibold text-cyan-300">
                {modalState.intent === 'demo'
                  ? 'Live Demo URL Not Published Yet'
                  : 'GitHub Repository Link Not Added Yet'}
              </p>
              <p className="mt-1 text-slate-300">
                {modalState.intent === 'demo'
                  ? 'A public deployment URL has not been attached to this project yet. You can contact Amrish directly for a walkthrough or source code review.'
                  : 'A public GitHub repository URL has not been provided yet. Once published, the direct repository link will appear here.'}
              </p>
            </div>

            {modalState.project.highlights && (
              <div className="mt-5">
                <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Key Implementation Highlights
                </h4>
                <ul className="space-y-2">
                  {modalState.project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5">
              <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {modalState.project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
              <a
                href="#contact"
                onClick={() => setModalState(null)}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/25"
              >
                Request Walkthrough
              </a>
              <button
                type="button"
                onClick={() => setModalState(null)}
                className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
