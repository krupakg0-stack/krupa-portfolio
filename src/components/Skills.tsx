import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';
import { SkillIcon } from './TechIcons';

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[rgba(148,173,255,0.1)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#5B8CFF] mb-3">
                Capabilities &amp; Stack
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FF] text-balance">
                Technical Skills
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#A0A9BC] max-w-md">
              Core languages, web technologies, backend services, and everyday development tools I build with.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.skills.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.06}>
              <div className="h-full p-6 sm:p-7 rounded-2xl bg-[#101729] hairline-border hover:border-[#5B8CFF]/40 transition-colors duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                      {category.title}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-[#A0A9BC]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A0A9BC] mb-6">
                    {category.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 p-3.5 rounded-xl bg-[#080B16]/75 hairline-border hover:border-[#5B8CFF]/45 hover:-translate-y-0.5 transition-all duration-150"
                    >
                      <span className="shrink-0 w-9 h-9 rounded-lg bg-[#101729] hairline-border flex items-center justify-center text-[#F5F7FF] group-hover:text-[#5B8CFF] transition-colors">
                        <SkillIcon iconKey={skill.iconKey} className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-medium text-[#F5F7FF] truncate">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
