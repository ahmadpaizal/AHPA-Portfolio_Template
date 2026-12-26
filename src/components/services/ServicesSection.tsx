import { Briefcase, Code2, Globe, Kanban } from "lucide-react";
import { servicesData, type ServiceItem } from "../../data/services";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";

const iconMap: Record<ServiceItem["icon"], typeof Globe> = {
  globe: Globe,
  code: Code2,
  kanban: Kanban,
  briefcase: Briefcase,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#090909] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
            <span className="font-[var(--font-mono)] tabular-nums">06</span>
            <span>What I Do</span>
          </div>
          <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
            Capabilities &amp; Areas of Work
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={idx * 0.08} className="perspective-1200">
                <TiltCard3D
                  maxTilt={9}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#121212] p-7 transition-colors hover:border-[#D58B45]/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[var(--font-mono)] text-xs text-[#D58B45] tabular-nums">
                      {service.index}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#D6C1A3]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-12">
                    <h3 className="font-[var(--font-display)] text-xl font-semibold tracking-tight text-[#F5F3EF]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#929292]">
                      {service.description}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
