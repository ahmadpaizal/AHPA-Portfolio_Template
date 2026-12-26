import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { type CertificateItem } from "../../data/certificates";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!certificate) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121212]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#090909]/85 text-[#F5F3EF] transition-colors hover:border-[#D58B45] hover:text-[#D58B45] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#0B0B0B] p-4 sm:p-8 flex items-center justify-center">
              <img
                src={certificate.image}
                alt={certificate.imageAlt || certificate.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto rounded-lg object-contain border border-white/10"
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                <p className="text-xs text-[#D58B45]">
                  {certificate.category}
                  <span aria-hidden="true" className="mx-2 text-white/25">
                    ·
                  </span>
                  <span className="font-[var(--font-mono)] text-[#929292] tabular-nums">
                    {certificate.issueDate}
                  </span>
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-2 font-[var(--font-display)] text-xl font-semibold text-[#F5F3EF] sm:text-2xl"
                >
                  {certificate.title}
                </h3>
                <p className="mt-1 text-sm text-[#B8B4AD]">
                  {certificate.issuer}
                  {certificate.credentialId
                    ? ` · ID: ${certificate.credentialId}`
                    : ""}
                </p>
              </div>

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D58B45] px-5 py-2.5 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#D6C1A3] whitespace-nowrap shrink-0"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
