import { experienceData } from "../../data/experience";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#090909] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
            <span className="font-[var(--font-mono)] tabular-nums">02</span>
            <span>Experience</span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
            Current Roles &amp; Practice
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#929292]">
            Active positions bridging engineering leadership and business development. Additional dates, scopes, and outcomes remain editable as they are added.
          </p>
        </Reveal>

        {/* Spatial 3D timeline */}
        <div className="relative mt-16 pl-6 md:pl-12">
          {/* Connecting vertical depth rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-0 w-px bg-gradient-to-b from-[#D58B45] via-white/18 to-transparent md:left-3"
          />

          <div className="flex flex-col gap-10">
            {experienceData.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.12} className="relative">
                {/* Timeline node marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-10 -left-[29px] h-2.5 w-2.5 rounded-full border border-[#D58B45] bg-[#090909] md:-left-[41px]"
                />

                <div className="perspective-1200">
                  <TiltCard3D
                    maxTilt={5}
                    className="rounded-2xl border border-white/12 bg-[#121212] p-7 transition-colors hover:border-[#D58B45]/45 sm:p-9"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="font-[var(--font-mono)] text-xs text-[#D6C1A3] tabular-nums">
                          {entry.index}
                          <span aria-hidden="true" className="mx-2 text-white/25">
                            ·
                          </span>
                          {entry.period}
                        </p>
                        <h3 className="mt-3 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#F5F3EF] sm:text-3xl">
                          {entry.company}
                        </h3>
                        <p className="mt-1.5 text-base font-medium text-[#D58B45]">
                          {entry.position}
                        </p>
                      </div>

                      {entry.focusAreas && entry.focusAreas.length > 0 && (
                        <p className="text-xs text-[#929292] md:max-w-[280px] md:text-right">
                          {entry.focusAreas.join(" · ")}
                        </p>
                      )}
                    </div>

                    {entry.description ? (
                      <p className="mt-6 max-w-[68ch] border-t border-white/10 pt-5 text-sm leading-relaxed text-[#B8B4AD]">
                        {entry.description}
                      </p>
                    ) : (
                      <p className="mt-6 border-t border-white/10 pt-5 text-sm text-[#7A7A7A]">
                        Role overview and achievements can be added directly in the experience configuration file.
                      </p>
                    )}

                    {entry.achievements && entry.achievements.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm text-[#B8B4AD]">
                        {entry.achievements.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D58B45]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </TiltCard3D>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
