import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './TechIcons';

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-[rgba(148,173,255,0.12)] bg-[#080B16] py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#F5F7FF]">
              {PORTFOLIO_DATA.brand.name}
            </p>
            <p className="text-sm text-[#A0A9BC] mt-1">
              {PORTFOLIO_DATA.brand.footerTagline}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex items-center gap-5">
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 text-sm text-[#A0A9BC] hover:text-[#F5F7FF] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-[#5B8CFF]" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#A0A9BC]/40">
                ·
              </span>
              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 text-sm text-[#A0A9BC] hover:text-[#F5F7FF] transition-colors"
              >
                <GitHubIcon className="w-4 h-4 text-[#9B7BFF]" />
                GitHub
              </a>
            </div>
            <p className="text-xs text-[#A0A9BC]">
              {PORTFOLIO_DATA.brand.copyright}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#101729]/90 backdrop-blur-md hairline-border-strong text-[#F5F7FF] hover:border-[#5B8CFF] hover:-translate-y-0.5 transition-all duration-150 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
        >
          <ArrowUp className="w-4 h-4 text-[#5B8CFF]" />
        </button>
      )}
    </>
  );
}
