import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  contactConfig,
  getChannelHref,
  type ContactChannelId,
} from "../../data/socials";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";
import { MagneticButton } from "../animations/MagneticButton";

const channelIcons: Record<ContactChannelId, typeof Mail> = {
  email: Mail,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const emailChannel = contactConfig.channels.find((c) => c.id === "email");
  const emailConfigured = emailChannel && Boolean(emailChannel.value.trim());

  const handleCopyEmail = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId("email");
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#090909] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
            <span className="font-[var(--font-mono)] tabular-nums">08</span>
            <span>Contact</span>
          </div>

          <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2.2rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F3EF]">
            {contactConfig.headline}
          </h2>

          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#929292] sm:text-lg">
            {contactConfig.supportingText}
          </p>

          {emailConfigured && emailChannel && (
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={`mailto:${emailChannel.value.trim()}`}
                className="gap-2 rounded-full bg-[#D58B45] px-7 py-3.5 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#D6C1A3]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => handleCopyEmail(emailChannel.value.trim())}
                className="gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#D6C1A3] hover:text-[#D6C1A3]"
              >
                {copiedId === "email" ? (
                  <>
                    <Check className="h-4 w-4 text-[#D58B45]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </MagneticButton>
            </div>
          )}
        </Reveal>

        {/* 3D Floating Contact Channels Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {contactConfig.channels.map((channel, idx) => {
            const Icon = channelIcons[channel.id];
            const href = getChannelHref(channel);
            const configured = Boolean(href);

            return (
              <Reveal key={channel.id} delay={idx * 0.06} className="perspective-1200">
                <TiltCard3D
                  maxTilt={10}
                  className={`flex h-full min-h-[168px] flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    configured
                      ? "border-white/15 bg-[#131313] hover:border-[#D58B45]/55"
                      : "border-white/10 bg-[#101010]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181818] text-[#D6C1A3]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {configured && (
                      <ArrowUpRight
                        className="h-4 w-4 text-[#D58B45]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="mt-8">
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F5F3EF]">
                      {channel.label}
                    </h3>

                    {configured && href ? (
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <a
                          href={href}
                          target={channel.id === "email" ? undefined : "_blank"}
                          rel={
                            channel.id === "email"
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="truncate text-xs font-medium text-[#D58B45] transition-colors hover:text-[#D6C1A3]"
                        >
                          {channel.displayValue || channel.actionLabel}
                        </a>
                        {channel.id === "email" && (
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(channel.value.trim())}
                            aria-label="Copy email address"
                            className="text-[#929292] hover:text-[#F5F3EF] cursor-pointer"
                          >
                            {copiedId === "email" ? (
                              <Check className="h-3.5 w-3.5 text-[#D58B45]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    ) : (
                      <p className="mt-1.5 text-xs text-[#7D7D7D]">
                        Ready to configure
                      </p>
                    )}
                  </div>
                </TiltCard3D>
              </Reveal>
            );
          })}
        </div>

        {!contactConfig.channels.some((c) => Boolean(getChannelHref(c))) && (
          <Reveal delay={0.18} className="mt-8">
            <p className="text-xs text-[#8A8A8A]">
              Contact handles and links are intentionally left blank to avoid invented details. Add real values in the contact configuration file to activate direct email, copy, WhatsApp, and social links.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
