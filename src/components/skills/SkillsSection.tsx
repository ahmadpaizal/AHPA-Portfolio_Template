import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, Palette, TrendingUp } from "lucide-react";
import { skillCategories } from "../../data/skills";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const categoryIcons: Record<string, typeof Code2> = {
  "web-development": Code2,
  "software-development": Cpu,
  "design-digital": Palette,
  "business-management": TrendingUp,
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const reducedMotion = useReducedMotion();
  const activeCategory =
    skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-[#0D0D0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
              <span className="font-[var(--font-mono)] tabular-nums">03</span>
              <span>Skills &amp; Expertise</span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
              Tools, Disciplines &amp; Foundations
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#929292]">
            An editable index of technologies and business capabilities explored across projects and studies.
          </p>
        </Reveal>

        {/* Interactive category switcher */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-12 flex flex-wrap gap-2 border-b border-white/10 pb-4"
        >
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] ?? Code2;
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#D58B45] text-[#090909]"
                    : "border border-white/12 bg-transparent text-[#B8B4AD] hover:border-white/30 hover:text-[#F5F3EF]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active category spatial 3D showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            role="tabpanel"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <p className="max-w-2xl text-base text-[#929292]">
              {activeCategory.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {activeCategory.skills.map((skill, idx) => (
                <div key={skill.name} className="perspective-1200">
                  <TiltCard3D
                    maxTilt={10}
                    className="flex h-full min-h-[126px] flex-col justify-between rounded-2xl border border-white/12 bg-[#141414] p-6 transition-colors hover:border-[#D6C1A3]/45"
                  >
                    <span className="font-[var(--font-mono)] text-xs text-[#D58B45] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="mt-5">
                      <h3 className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[#F5F3EF]">
                        {skill.name}
                      </h3>
                      {skill.context && (
                        <p className="mt-1 text-xs text-[#929292]">
                          {skill.context}
                        </p>
                      )}
                    </div>
                  </TiltCard3D>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
