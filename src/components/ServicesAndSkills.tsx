import { useState } from 'react';
import { SERVICES, SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

export function ServicesAndSkills() {
  const [activeSkillTab, setActiveSkillTab] = useState<SkillGroup['id']>('core');

  const currentGroup =
    SKILL_GROUPS.find((group) => group.id === activeSkillTab) ?? SKILL_GROUPS[0];

  return (
    <section id="services" className="border-t border-[#161A1F] bg-[#060708] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Services Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#FF7E36]">Skills & Services</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Practical frontend engineering built for real browsers and real users.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#9BA3AC]">
            From responsive landing pages to interactive JavaScript tools, every build focuses on
            clean markup, dependable responsiveness, and accessible contrast.
          </p>
        </div>

        {/* Numbered Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => (
            <article
              key={service.number}
              className="flex flex-col justify-between rounded-2xl border border-[#1C2228] bg-[#0B0D10] p-6 sm:p-8 hover:border-[#2C353F] transition-colors duration-200"
            >
              <div>
                <p
                  className={`font-mono text-sm font-semibold tabular-nums ${
                    index % 2 === 0 ? 'text-[#45D645]' : 'text-[#FF7E36]'
                  }`}
                >
                  {service.number}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B0B8C0] sm:text-base">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#181D23] pt-4 text-xs font-medium text-[#8D96A0]">
                {service.deliverables.map((item, itemIdx) => (
                  <span key={item}>
                    {item}
                    {itemIdx < service.deliverables.length - 1 && (
                      <span className="mx-2 text-[#454D56]" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Technical Skills Matrix */}
        <div className="mt-16 rounded-2xl border border-[#1C2228] bg-[#0B0D10] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#45D645]">Technical Toolkit</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Core stack and everyday engineering skills
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9BA3AC]">
                {currentGroup.summary}
              </p>
            </div>

            {/* Interactive Segmented Tab Control */}
            <div
              role="tablist"
              aria-label="Skill categories"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#1F252C] bg-[#060708] p-1"
            >
              {SKILL_GROUPS.map((group) => {
                const isActive = group.id === activeSkillTab;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSkillTab(group.id)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                      isActive
                        ? 'bg-[#107C10] text-white'
                        : 'text-[#9BA3AC] hover:text-white'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {currentGroup.items.map((skill, idx) => (
              <div
                key={skill.name}
                className="rounded-xl border border-[#181E24] bg-[#07090B] p-5"
              >
                <p className="text-xs font-medium text-[#8D96A0]">{skill.context}</p>
                <p
                  className={`mt-1.5 font-display text-lg font-bold ${
                    idx % 2 === 0 ? 'text-white' : 'text-[#FF8A47]'
                  }`}
                >
                  {skill.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#9BA3AC]">{skill.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
