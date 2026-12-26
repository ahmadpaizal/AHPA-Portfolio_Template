import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";
import { IdentityCardIntro } from "./components/three/IdentityCardIntro";
import { Navbar } from "./components/navigation/Navbar";
import { HeroSection } from "./components/hero/HeroSection";
import { MarqueeDivider } from "./components/layout/MarqueeDivider";
import { AboutSection } from "./components/about/AboutSection";
import { ExperienceSection } from "./components/experience/ExperienceSection";
import { SkillsSection } from "./components/skills/SkillsSection";
import { ProjectsSection } from "./components/projects/ProjectsSection";
import { CertificatesSection } from "./components/certificates/CertificatesSection";
import { ServicesSection } from "./components/services/ServicesSection";
import { WorkflowSection } from "./components/services/WorkflowSection";
import { ContactSection } from "./components/contact/ContactSection";
import { Footer } from "./components/layout/Footer";
import { useReducedMotion } from "./hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const INTRO_STORAGE_KEY = "portfolio_intro_seen_v1";

export default function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });
  const [introKey, setIntroKey] = useState(0);

  // Sync Lenis smooth scroll & GSAP ScrollTrigger progress line
  useEffect(() => {
    if (showIntro || reducedMotion) return;

    const lenis = new Lenis({
      duration: 0.78,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    const progressTween = progressBarRef.current
      ? gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        })
      : null;

    return () => {
      progressTween?.kill();
      gsap.ticker.remove(onRaf);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [showIntro, reducedMotion]);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "true");
    } catch {
      // Ignore storage access errors
    }
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const handleNavigate = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-[#F5F3EF]">
        {showIntro && (
          <IdentityCardIntro
            key={introKey}
            onComplete={handleIntroComplete}
          />
        )}

        {/* Hairline scroll progress accent */}
        {!showIntro && !reducedMotion && (
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left scale-x-0 bg-[#D58B45] pointer-events-none"
          />
        )}

        <Navbar onNavigate={handleNavigate} />

        <main className={showIntro ? "h-screen overflow-hidden" : undefined}>
          <HeroSection onNavigate={handleNavigate} suspend3D={showIntro} />
          <MarqueeDivider />
          <AboutSection onNavigate={handleNavigate} />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificatesSection />
          <ServicesSection />
          <WorkflowSection />
          <ContactSection />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onReplayIntro={handleReplayIntro}
        />
      </div>
    </MotionConfig>
  );
}
