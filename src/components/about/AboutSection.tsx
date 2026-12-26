import { useState } from "react";
import { ArrowUpRight, Box } from "lucide-react";
import { personalData } from "../../data/personal";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";
import { MagneticButton } from "../animations/MagneticButton";

interface AboutSectionProps {
  onNavigate: (targetId: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#0D0D0D] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: 3D tilted abstract portrait frame */}
        <Reveal className="lg:col-span-5">
          <div className="perspective-1600 h-full">
            <TiltCard3D
              maxTilt={9}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#141414] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-[#111111]">
                {!imgFailed ? (
                  <img
                    src={personalData.portraitImage}
                    alt={personalData.portraitAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b1713] to-[#090909] p-8 text-center">
                    <Box className="h-10 w-10 text-[#D58B45]" aria-hidden="true" />
                    <p className="mt-4 font-[var(--font-display)] text-lg font-medium text-[#F5F3EF]">
                      {personalData.fullName}
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-[var(--font-mono)] text-xs text-[#D6C1A3] tabular-nums">
                    {personalData.brandName}
                  </p>
                  {!personalData.isPortraitCustom && (
                    <p className="mt-1 text-xs text-[#B5AFA5]">
                      Abstract visual frame — ready for portrait upload
                    </p>
                  )}
                </div>
              </div>
            </TiltCard3D>
          </div>
        </Reveal>

        {/* Right: Editable biography & education */}
        <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-7">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
            <span className="font-[var(--font-mono)] tabular-nums">01</span>
            <span>About</span>
          </div>

          <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
            {personalData.aboutHeadline}
          </h2>

          <div className="mt-7 space-y-5 max-w-[62ch] text-base leading-[1.72] text-[#B8B4AD] sm:text-[17px]">
            {personalData.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Education row separated cleanly by hairlines (zero nested cards) */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-b border-white/12 py-7 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-[#929292]">Education</p>
              <p className="mt-1.5 font-[var(--font-display)] text-base font-medium text-[#F5F3EF]">
                {personalData.education.program}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#929292]">Institution</p>
              <p className="mt-1.5 font-[var(--font-display)] text-base font-medium text-[#F5F3EF]">
                {personalData.education.institution}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#929292]">Location</p>
              <p className="mt-1.5 font-[var(--font-display)] text-base font-medium text-[#F5F3EF]">
                {personalData.education.country}
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("experience");
              }}
              className="gap-2 rounded-full bg-[#F5F3EF] px-6 py-3 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#D6C1A3]"
            >
              <span>View Experience</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("projects");
              }}
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#D58B45] hover:text-[#D58B45]"
            >
              Selected Projects
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
