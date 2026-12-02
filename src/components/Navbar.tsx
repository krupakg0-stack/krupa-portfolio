import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('#home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const sectionIds = PORTFOLIO_DATA.navLinks.map((link) => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#080B16]/88 backdrop-blur-md border-b border-[rgba(148,173,255,0.14)]'
          : 'bg-[#080B16]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F5F7FF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF] rounded-md px-1 py-0.5"
        >
          {PORTFOLIO_DATA.brand.logoText}
        </a>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A0A9BC]"
        >
          {PORTFOLIO_DATA.navLinks.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF] rounded-sm ${
                  isActive ? 'text-[#F5F7FF]' : 'hover:text-[#F5F7FF]'
                }`}
              >
                {item.label}
                {isActive &&
                  (prefersReducedMotion ? (
                    <span className="absolute left-0 right-0 bottom-0.5 h-0.5 bg-gradient-to-r from-[#5B8CFF] to-[#9B7BFF] rounded-full" />
                  ) : (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0.5 h-0.5 bg-gradient-to-r from-[#5B8CFF] to-[#9B7BFF] rounded-full"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16]"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg hairline-border bg-[#101729] text-[#F5F7FF] hover:border-[#5B8CFF]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[rgba(148,173,255,0.14)] bg-[#080B16]/95 backdrop-blur-lg"
        >
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-6xl px-5 py-4 flex flex-col gap-1">
            {PORTFOLIO_DATA.navLinks.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#101729] text-[#F5F7FF] hairline-border'
                      : 'text-[#A0A9BC] hover:text-[#F5F7FF] hover:bg-[#101729]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('#contact')}
              className="mt-2 sm:hidden inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] rounded-lg transition-colors whitespace-nowrap"
            >
              Let&apos;s Connect
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
