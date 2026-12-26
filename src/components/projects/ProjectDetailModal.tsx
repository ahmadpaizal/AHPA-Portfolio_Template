import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { type ProjectItem } from "../../data/projects";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
          >
            {/* Header image */}
            <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#0B0B0B]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/25 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#090909]/85 text-[#F5F3EF] transition-colors hover:border-[#D58B45] hover:text-[#D58B45] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              {project.isAbstractVisual && (
                <span className="absolute bottom-4 left-6 text-xs text-[#D6C1A3]/90">
                  Abstract visual preview — replace with screenshot when available
                </span>
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#929292]">
                <span className="font-[var(--font-mono)] text-[#D58B45] tabular-nums">
                  Project {project.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D6C1A3]">{project.status}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#F5F3EF] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[#B8B4AD]">
                {project.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/10 pt-7 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-medium tracking-[0.12em] text-[#D6C1A3]">
                    {project.highlightsLabel}
                  </h4>
                  <ul className="mt-3.5 space-y-2 text-sm text-[#B8B4AD]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D58B45]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-medium tracking-[0.12em] text-[#D6C1A3]">
                      Role
                    </h4>
                    <p className="mt-2 text-sm text-[#F5F3EF]">
                      {project.roles.join(" · ")}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium tracking-[0.12em] text-[#D6C1A3]">
                      Technology Stack
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8B4AD]">
                      {project.technologies.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Conditional external links — hidden gracefully when unavailable */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#D58B45] hover:text-[#D58B45]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D58B45] px-5 py-2.5 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#D6C1A3]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {!project.githubUrl && !project.liveDemoUrl && (
                    <span className="text-xs text-[#929292]">
                      Public repository and live demo links are not yet published for this project.
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm font-medium text-[#D6C1A3] transition-colors hover:text-[#F5F3EF] cursor-pointer px-2 py-1"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
