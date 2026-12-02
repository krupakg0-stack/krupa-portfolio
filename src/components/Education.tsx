import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
              Academic Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance">
              Education
            </h2>
          </div>
        </Reveal>

        <div className="relative pl-8 sm:pl-10">
          {/* Vertical connecting hairline */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#5B8CFF]/60 via-[rgba(148,173,255,0.2)] to-transparent"
          />

          <div className="space-y-6">
            {PORTFOLIO_DATA.education.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 0.08}>
                <div className="relative">
                  {/* Timeline Node Icon */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-8 sm:-left-10 top-6 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#101729] hairline-border-strong flex items-center justify-center text-[#5B8CFF]"
                  >
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/40 transition-colors duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="font-display text-xl font-bold text-[#F5F7FF]">
                        {entry.degree}
                      </h3>
                      <span className="text-xs font-semibold text-[#5B8CFF] whitespace-nowrap">
                        {entry.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#CBD5EC] mb-4">
                      <span className="font-medium">{entry.institution}</span>
                      <span aria-hidden="true" className="text-[#A0A9BC]/40">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#A0A9BC]">
                        <MapPin className="w-3.5 h-3.5 text-[#9B7BFF]" />
                        {entry.location}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-[1.7] text-[#A0A9BC] max-w-3xl">
                      {entry.details}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Future Milestone Slot */}
            <Reveal delay={0.12}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-8 sm:-left-10 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#080B16] hairline-border flex items-center justify-center text-[#A0A9BC]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A0A9BC]/60" />
                </div>
                <div className="px-6 py-4 rounded-2xl bg-[#080B16]/50 hairline-border border-dashed">
                  <p className="text-sm text-[#A0A9BC]">
                    Additional academic milestones and coursework highlights can be added directly in{' '}
                    <code className="font-mono text-xs text-[#5B8CFF]">src/data/portfolio.ts</code>.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
