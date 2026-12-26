import { workflowSteps } from "../../data/services";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="relative border-t border-white/10 bg-[#0D0D0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
              <span className="font-[var(--font-mono)] tabular-nums">07</span>
              <span>Creative Process</span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
              How Digital Solutions Take Shape
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#929292]">
            A clear five-step sequence keeping user intent, engineering clarity, and business goals aligned.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop horizontal connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-[#D58B45]/50 via-white/15 to-[#D58B45]/50"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {workflowSteps.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 0.07} className="perspective-1200">
                <TiltCard3D
                  maxTilt={8}
                  className="relative flex h-full flex-col rounded-2xl border border-white/12 bg-[#141414] p-6 transition-colors hover:border-[#D6C1A3]/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-xs font-medium text-[#D58B45] tabular-nums">
                      {step.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#D58B45]/75"
                    />
                  </div>
                  <h3 className="mt-9 font-[var(--font-display)] text-xl font-semibold tracking-tight text-[#F5F3EF]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#929292]">
                    {step.description}
                  </p>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
