import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { personalData } from "../../data/personal";
import { MagneticButton } from "../animations/MagneticButton";
import { HeroSculptureCanvas } from "../three/HeroSculptureCanvas";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface HeroSectionProps {
  onNavigate: (targetId: string) => void;
  suspend3D?: boolean;
}

export function HeroSection({ onNavigate, suspend3D = false }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between pt-20 pb-10 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left column: editorial typographic hierarchy */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col justify-center lg:col-span-6"
        >
          <p className="text-sm font-medium tracking-[0.14em] text-[#D6C1A3]">
            {personalData.fullName}
          </p>

          <h1 className="mt-4 font-[var(--font-display)] text-[clamp(2.65rem,5.4vw,4.85rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F5F3EF]">
            Technology &amp;{" "}
            <span className="text-[#D58B45]">Business</span>
          </h1>

          <p className="mt-5 font-[var(--font-display)] text-xl font-medium tracking-[-0.01em] text-[#D6C1A3] sm:text-2xl">
            {personalData.supportingStatement}
          </p>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#929292] sm:text-[17px]">
            {personalData.heroSummary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("projects");
              }}
              className="gap-2 rounded-full bg-[#D58B45] px-7 py-3.5 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#D6C1A3]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="rounded-full border border-white/15 bg-transparent px-7 py-3.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#D6C1A3]/60 hover:text-[#D6C1A3]"
            >
              Contact Me
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right column: immersive Three.js floating sculpture */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-[360px] w-full items-center justify-center sm:h-[460px] lg:col-span-6 lg:h-[580px]"
        >
          {!suspend3D ? <HeroSculptureCanvas /> : null}
        </motion.div>
      </div>

      {/* Bottom full-width discipline row + scroll cue */}
      <div className="mx-auto mt-10 flex w-full max-w-[1320px] flex-col gap-6 border-t border-white/10 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.04em] text-[#929292] sm:text-sm">
          {personalData.disciplines.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span className="whitespace-nowrap">{item}</span>
              {idx < personalData.disciplines.length - 1 && (
                <span aria-hidden="true" className="text-[#D58B45]">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate("about")}
          aria-label="Scroll to About section"
          className="inline-flex items-center gap-2 self-start text-xs font-medium tracking-[0.12em] text-[#D6C1A3] transition-colors hover:text-[#F5F3EF] cursor-pointer sm:self-auto whitespace-nowrap"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
