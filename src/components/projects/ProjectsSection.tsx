import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { projectsData, type ProjectItem } from "../../data/projects";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";
import { ProjectDetailModal } from "./ProjectDetailModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#090909] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
              <span className="font-[var(--font-mono)] tabular-nums">04</span>
              <span>Selected Projects</span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
              Digital Systems &amp; Web Builds
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#929292]">
            Abstract 3D visuals represent each project until final screenshots are supplied. Select any card to inspect full details.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08} className="perspective-1600">
              <TiltCard3D
                maxTilt={7}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#121212] transition-colors hover:border-[#D58B45]/45"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className="flex h-full w-full flex-col text-left cursor-pointer"
                >
                  {/* Visual frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D0D]">
                    {!brokenImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b1612] to-[#090909]">
                        <Layers
                          className="h-9 w-9 text-[#D58B45]"
                          aria-hidden="true"
                        />
                        <span className="mt-3 text-sm text-[#D6C1A3]">
                          {project.shortTitle}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"
                    />
                  </div>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#929292]">
                      <span className="font-[var(--font-mono)] text-[#D58B45] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D6C1A3]">{project.status}</span>
                    </div>

                    <h3 className="mt-3 font-[var(--font-display)] text-xl font-semibold leading-snug tracking-tight text-[#F5F3EF] transition-colors group-hover:text-[#D6C1A3] sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#929292]">
                      {project.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <span className="truncate text-xs text-[#B8B4AD]">
                          {project.technologies.slice(0, 4).join(" · ")}
                          {project.technologies.length > 4
                            ? ` · +${project.technologies.length - 4}`
                            : ""}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#D58B45] transition-transform duration-300 group-hover:translate-x-0.5">
                          <span>Inspect</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
