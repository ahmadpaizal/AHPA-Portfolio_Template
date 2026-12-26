import { ArrowUp, RotateCcw } from "lucide-react";
import { personalData } from "../../data/personal";
import { contactConfig, getChannelHref } from "../../data/socials";

interface FooterProps {
  onNavigate: (targetId: string) => void;
  onReplayIntro: () => void;
}

const footerNav = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" },
];

export function Footer({ onNavigate, onReplayIntro }: FooterProps) {
  const activeSocials = contactConfig.channels.filter((c) =>
    Boolean(getChannelHref(c)),
  );

  return (
    <footer className="border-t border-white/10 bg-[#0B0B0B]">
      {/* Subtle architectural copper hairline accent */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#D58B45]/45 to-transparent"
      />

      <div className="mx-auto max-w-[1320px] px-6 py-14 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand block */}
          <div>
            <p className="font-[var(--font-display)] text-lg font-semibold tracking-[0.14em] text-[#F5F3EF]">
              {personalData.brandName.toUpperCase()}
            </p>
            <p className="mt-2 text-sm text-[#D6C1A3]">
              Technology &amp; Business
            </p>
            <p className="mt-3 text-xs text-[#8A8A8A]">
              {personalData.education.institution}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {personalData.education.country}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#929292]">
            {footerNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="transition-colors hover:text-[#F5F3EF] cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#D6C1A3] transition-colors hover:border-[#D58B45] hover:text-[#F5F3EF] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("hero")}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#F5F3EF] transition-colors hover:border-[#D58B45] hover:text-[#D58B45] cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {personalData.copyrightYear} {personalData.fullName}. All Rights
            Reserved.
          </p>

          {activeSocials.length > 0 ? (
            <div className="flex flex-wrap items-center gap-5">
              {activeSocials.map((social) => {
                const href = getChannelHref(social)!;
                return (
                  <a
                    key={social.id}
                    href={href}
                    target={social.id === "email" ? undefined : "_blank"}
                    rel={
                      social.id === "email" ? undefined : "noopener noreferrer"
                    }
                    className="transition-colors hover:text-[#D6C1A3]"
                  >
                    {social.label}
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="text-[#787878]">
              Social links appear here once configured.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
