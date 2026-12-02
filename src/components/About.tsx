import { Compass, GraduationCap, Target } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

const cardIcons = {
  education: GraduationCap,
  interests: Compass,
  goal: Target,
};

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
              About
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance">
              {PORTFOLIO_DATA.about.heading}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Narrative Prose */}
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-base sm:text-[17px] leading-[1.75] text-[#E2E8F8] font-medium">
              {PORTFOLIO_DATA.about.introParagraph}
            </p>
            <div className="h-px bg-[rgba(148,173,255,0.12)]" />
            {PORTFOLIO_DATA.about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-[1.75] text-[#A0A9BC]">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Right: 3 Structured Information Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.about.cards.map((card, index) => {
              const Icon = cardIcons[card.id as keyof typeof cardIcons] || Target;
              return (
                <Reveal key={card.id} delay={index * 0.06}>
                  <div className="group p-6 rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/40 transition-colors duration-200">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-xl bg-[#080B16] hairline-border flex items-center justify-center text-[#5B8CFF] group-hover:text-[#9B7BFF] transition-colors duration-200">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-[#F5F7FF] mb-1.5">
                          {card.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] leading-[1.65] text-[#A0A9BC]">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
