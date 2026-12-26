import { useState } from "react";
import { Award, FileBadge2, Maximize2 } from "lucide-react";
import { certificatesData, type CertificateItem } from "../../data/certificates";
import { Reveal } from "../animations/Reveal";
import { TiltCard3D } from "../animations/TiltCard3D";
import { CertificateModal } from "./CertificateModal";

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );
  const hasCertificates = certificatesData.length > 0;

  return (
    <section
      id="certificates"
      className="relative border-t border-white/10 bg-[#0D0D0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#D58B45]">
              <span className="font-[var(--font-mono)] tabular-nums">05</span>
              <span>Certificates &amp; Achievements</span>
            </div>
            <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F3EF]">
              Verified Credential Vault
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#929292]">
            Reserved exclusively for verified documents, issuing organizations, and credential links once uploaded.
          </p>
        </Reveal>

        {!hasCertificates ? (
          <Reveal delay={0.08} className="mt-14 perspective-1600">
            <TiltCard3D
              maxTilt={5}
              className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#121212] p-8 sm:p-12 lg:p-16"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                {/* Architectural layered 3D empty document silhouette */}
                <div className="relative flex items-center justify-center lg:col-span-5">
                  <div className="relative h-56 w-full max-w-[320px]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-xl border border-white/8 bg-[#161514]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-2 rounded-xl border border-[#D6C1A3]/15 bg-[#191715]"
                    />
                    <div className="relative flex h-full w-full flex-col justify-between rounded-xl border border-[#D58B45]/35 bg-gradient-to-br from-[#1d1a16] to-[#11100f] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between">
                        <FileBadge2
                          className="h-6 w-6 text-[#D58B45]"
                          aria-hidden="true"
                        />
                        <span className="font-[var(--font-mono)] text-xs text-[#D6C1A3]/80 tabular-nums">
                          00 Entries
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <div className="h-px w-full bg-white/10" />
                        <p className="font-[var(--font-display)] text-base font-medium text-[#F5F3EF]">
                          Archive Ready for Uploads
                        </p>
                        <p className="text-xs text-[#929292]">
                          No placeholder or invented certificates displayed.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clear description of ready structure */}
                <div className="lg:col-span-7">
                  <h3 className="font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#F5F3EF]">
                    A clean archive awaiting verified credentials.
                  </h3>
                  <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#929292]">
                    As soon as real certificate images and metadata are added to the certificates data file, this vault automatically switches to an interactive 3D document gallery with fullscreen preview and verification links.
                  </p>
                  <div className="mt-7 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#B8B4AD]">
                    Supported fields: Certificate Title · Issuing Organization · Issue Date · Credential ID · Verification URL · Category · Certificate Image
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </Reveal>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {certificatesData.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.08} className="perspective-1200">
                <TiltCard3D
                  maxTilt={8}
                  className="group overflow-hidden rounded-2xl border border-white/12 bg-[#141414] transition-colors hover:border-[#D58B45]/45"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="flex h-full w-full flex-col text-left cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E0E]">
                      <img
                        src={cert.image}
                        alt={cert.imageAlt || cert.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#090909]/80 text-[#F5F3EF] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs text-[#929292]">
                        <span className="text-[#D58B45]">{cert.category}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span className="font-[var(--font-mono)] tabular-nums">
                          {cert.issueDate}
                        </span>
                      </p>
                      <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#F5F3EF]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#B8B4AD]">
                        <Award className="h-3.5 w-3.5 text-[#D6C1A3]" aria-hidden="true" />
                        <span>{cert.issuer}</span>
                      </p>
                    </div>
                  </button>
                </TiltCard3D>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
