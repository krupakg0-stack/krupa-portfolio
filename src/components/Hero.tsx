import { useState } from 'react';
import { ArrowRight, Code2, Cpu, Laptop, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './TechIcons';

export function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[rgba(148,173,255,0.1)]"
    >
      {/* Subtle radial background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[540px] h-[540px] rounded-full bg-[#5B8CFF]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 w-[420px] h-[420px] rounded-full bg-[#9B7BFF]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Introduction & Primary CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#5B8CFF] mb-4">
              {PORTFOLIO_DATA.hero.introLabel}
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-[#F5F7FF] text-balance mb-4">
              {PORTFOLIO_DATA.hero.heading}
            </h1>

            <p className="font-display text-base sm:text-lg font-medium text-[#CBD5EC] mb-5">
              {PORTFOLIO_DATA.hero.subheading}
            </p>

            <p className="text-base sm:text-[17px] leading-[1.7] text-[#A0A9BC] max-w-xl mb-8">
              {PORTFOLIO_DATA.hero.description}
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-9">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F5F7FF] bg-[#5B8CFF] hover:bg-[#4A7DF2] rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B16]"
              >
                Explore My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#F5F7FF] bg-[#101729] hover:bg-[#162038] hairline-border-strong rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF]"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-[rgba(148,173,255,0.12)] w-full max-w-md">
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#A0A9BC] hover:text-[#F5F7FF] transition-colors py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF] rounded"
              >
                <LinkedInIcon className="w-4 h-4 text-[#5B8CFF]" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#A0A9BC]/40">
                /
              </span>
              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#A0A9BC] hover:text-[#F5F7FF] transition-colors py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8CFF] rounded"
              >
                <GitHubIcon className="w-4 h-4 text-[#9B7BFF]" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Frame with Subtle Gradient Border & Floating Motifs */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Floating decorative technology motifs */}
              <div
                aria-hidden="true"
                className="hidden sm:flex animate-float-slow absolute -top-4 -left-5 z-20 items-center justify-center w-11 h-11 rounded-xl bg-[#101729]/90 backdrop-blur-md hairline-border-strong text-[#5B8CFF]"
              >
                <Code2 className="w-5 h-5" />
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex animate-float-slow-delayed absolute top-1/3 -right-5 z-20 items-center justify-center w-11 h-11 rounded-xl bg-[#101729]/90 backdrop-blur-md hairline-border-strong text-[#9B7BFF]"
              >
                <Layers className="w-5 h-5" />
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex animate-float-slow absolute -bottom-3 left-6 z-20 items-center justify-center w-10 h-10 rounded-xl bg-[#101729]/90 backdrop-blur-md hairline-border-strong text-[#5B8CFF]"
              >
                <Cpu className="w-4 h-4" />
              </div>

              {/* Subtle gradient frame */}
              <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-[#5B8CFF]/60 via-[rgba(148,173,255,0.2)] to-[#9B7BFF]/55">
                <div className="relative rounded-[22.5px] overflow-hidden bg-[#101729] aspect-[3/4]">
                  {!imageFailed ? (
                    <img
                      src={PORTFOLIO_DATA.hero.portraitImage}
                      alt={PORTFOLIO_DATA.hero.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#101729] to-[#080B16] p-6 text-center">
                      <div className="w-16 h-16 rounded-2xl hairline-border flex items-center justify-center bg-[#080B16]/70">
                        <Laptop className="w-8 h-8 text-[#5B8CFF]" />
                      </div>
                      <p className="font-display text-lg font-semibold text-[#F5F7FF]">
                        {PORTFOLIO_DATA.brand.name}
                      </p>
                      <p className="text-xs text-[#A0A9BC]">Developer Workspace Illustration</p>
                    </div>
                  )}

                  {/* Measured bottom scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B16]/90 via-[#080B16]/45 to-transparent"
                  />

                  {/* Clean availability / learning caption */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#080B16]/85 backdrop-blur-md hairline-border">
                    <span className="text-xs font-medium text-[#F5F7FF]">
                      {PORTFOLIO_DATA.hero.availabilityLabel}
                    </span>
                    <span className="text-xs text-[#A0A9BC] whitespace-nowrap">REVA University</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
