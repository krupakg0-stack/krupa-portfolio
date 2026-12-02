import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

export function LearningJourney() {
  return (
    <section id="learning" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9B7BFF] mb-3">
                Continuous Growth
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance">
                Always Learning, Always Growing.
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#A0A9BC] max-w-md">
              Areas I actively explore and practice to strengthen my engineering fundamentals and creative problem-solving.
            </p>
          </div>
        </Reveal>

        {/* Responsive Horizontal Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PORTFOLIO_DATA.learningJourney.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <div className="h-full p-5 rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/45 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block font-mono text-xs tabular-nums text-[#5B8CFF] mb-4">
                    {item.index}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#F5F7FF] leading-snug mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#A0A9BC]">
                    {item.description}
                  </p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-[#5B8CFF]/35 via-[#9B7BFF]/25 to-transparent" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
