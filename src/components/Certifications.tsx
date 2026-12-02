import { useEffect, useState } from 'react';
import { Award, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { CertificationItem, PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

function CertificateFallbackGraphic({ title }: { title: string }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0D1426] via-[#101729] to-[#080B16] p-5 flex flex-col justify-between relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-lg border border-[rgba(148,173,255,0.14)] pointer-events-none"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-wider uppercase text-[#5B8CFF]">
          Certificate Preview
        </span>
        <Award className="w-5 h-5 text-[#9B7BFF]" />
      </div>
      <div className="relative z-10 my-auto space-y-2 py-2">
        <div className="w-12 h-0.5 bg-gradient-to-r from-[#5B8CFF] to-[#9B7BFF]" />
        <p className="font-display text-sm font-semibold text-[#F5F7FF] line-clamp-2">{title}</p>
      </div>
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#A0A9BC]">
        <span>Certificate Slot</span>
        <span className="font-mono">Image Unavailable</span>
      </div>
    </div>
  );
}

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
                Credentials
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance">
                Certifications &amp; Achievements
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#A0A9BC] max-w-md">
              Verified course completions and technical certifications in Python, data analysis, visualization, and algorithms.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PORTFOLIO_DATA.certifications.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <article className="group h-full rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/45 transition-colors duration-200 overflow-hidden flex flex-col">
                {/* Consistent landscape aspect ratio preserving complete original certificate */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview ${cert.name} certificate`}
                  className="relative aspect-[1.414/1] w-full bg-[#F8FAFC] border-b border-[rgba(148,173,255,0.14)] overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5B8CFF]"
                >
                  {cert.image && !failedImages[cert.id] ? (
                    <img
                      src={cert.image}
                      alt={`${cert.name} issued by ${cert.organization}`}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [cert.id]: true }))}
                      className="w-full h-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  ) : (
                    <CertificateFallbackGraphic title={cert.name} />
                  )}
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5F7FF] leading-snug mb-2">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-[#A0A9BC] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[#CBD5EC] font-medium">{cert.organization}</span>
                      <span aria-hidden="true" className="text-[#5B8CFF]/60">
                        ·
                      </span>
                      <span className="font-mono text-xs tabular-nums">{cert.completionDate}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold text-[#F5F7FF] bg-[#080B16] hover:bg-[#141D33] hover:border-[#5B8CFF]/50 hairline-border rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
                  >
                    <Eye className="w-4 h-4 text-[#5B8CFF]" />
                    View Certificate
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Large Full-Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#080B16]/90 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl bg-[#101729] hairline-border-strong overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[rgba(148,173,255,0.14)] shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#5B8CFF]">
                  {selectedCert.organization}
                  <span aria-hidden="true" className="mx-1.5 text-[#A0A9BC]/50">
                    ·
                  </span>
                  <span className="font-mono text-[#A0A9BC] tabular-nums">
                    {selectedCert.completionDate}
                  </span>
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-[#F5F7FF] truncate"
                >
                  {selectedCert.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#080B16] hairline-border text-xs sm:text-sm font-medium text-[#CBD5EC] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Large Readable Original Certificate Image */}
            <div className="p-4 sm:p-6 bg-[#080B16]/70 overflow-auto flex items-center justify-center flex-1">
              <div className="w-full flex items-center justify-center">
                {selectedCert.image && !failedImages[selectedCert.id] ? (
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.name} original certificate`}
                    referrerPolicy="no-referrer"
                    className="w-full max-w-4xl max-h-[70vh] object-contain rounded-lg bg-white shadow-xl"
                  />
                ) : (
                  <div className="w-full max-w-2xl aspect-[1.414/1] rounded-lg overflow-hidden">
                    <CertificateFallbackGraphic title={selectedCert.name} />
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-t border-[rgba(148,173,255,0.14)] bg-[#101729] shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#080B16] hairline-border text-xs sm:text-sm font-medium text-[#CBD5EC] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/45 transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#5B8CFF]" />
                    Open Original PDF
                  </a>
                )}

                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#080B16] hairline-border text-xs sm:text-sm font-medium text-[#CBD5EC] hover:text-[#F5F7FF] hover:border-[#5B8CFF]/45 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4 text-[#9B7BFF]" />
                    Verify Credential
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#5B8CFF] hover:bg-[#4A7DF2] text-xs sm:text-sm font-semibold text-[#F5F7FF] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF]"
              >
                Return to Gallery
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
