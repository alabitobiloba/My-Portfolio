import { useState } from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

const ABOUT_PILLARS = [
  {
    title: 'Semantic Foundation',
    detail: 'Writing structured HTML5 and modern CSS that renders cleanly without layout drift.',
  },
  {
    title: 'Interactive Logic',
    detail: 'Translating everyday user workflows into reliable JavaScript and React state.',
  },
  {
    title: 'Mobile Ergonomics',
    detail: 'Ensuring comfortable tap targets, readable line lengths, and zero horizontal scroll.',
  },
  {
    title: 'Continuous Growth',
    detail: 'Expanding from vanilla web builds into TypeScript, component systems, and APIs.',
  },
];

export function About() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-t border-[#161A1F] bg-[#080A0C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#1E242B] bg-[#0E1115]">
              {!imgFailed ? (
                <img
                  src={DEVELOPER_PROFILE.aboutPortrait}
                  alt="Alabi Oluwatobiloba working on frontend code at a dark minimalist desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0F1810] via-[#0B0D10] to-[#1A100A] p-8 text-center">
                  <Code2 className="h-12 w-12 text-[#3BD93B]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    {DEVELOPER_PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-sm text-[#9BA3AC]">{DEVELOPER_PROFILE.location}</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080A0C]/90 via-[#080A0C]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium text-[#D5DCE2]">
                  Lagos, Nigeria
                  <span className="mx-2 text-[#6D7680]" aria-hidden="true">·</span>
                  University of Ilorin
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Bio & Pillars */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-[#45D645]">About Me</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Turning ideas into clean, resilient browser experiences.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#B8C0C8]">
                <p>
                  I am <span className="font-semibold text-white">{DEVELOPER_PROFILE.fullName}</span>,
                  a frontend developer based in Lagos and a Computer Science undergraduate at the
                  University of Ilorin. My work focuses on taking concepts from blank documents to
                  interactive, mobile-responsive websites people can use effortlessly.
                </p>
                <p>
                  Through hands-on projects—from an interactive scoring quiz app and task manager to
                  a tactile web calculator and responsive portfolio layouts—I have built a solid
                  foundation in HTML, CSS, JavaScript, and modern component styling. I value bold
                  contrast, purposeful motion, and code that stays readable as projects grow.
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#1C2228] bg-[#0C0F13] p-5"
                >
                  <p
                    className={`text-sm font-semibold ${
                      index % 2 === 0 ? 'text-[#45D645]' : 'text-[#FF7E36]'
                    }`}
                  >
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9BA3AC]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#181D23] pt-6 text-sm">
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#45D645] hover:text-[#65E665] transition-colors"
              >
                <span>View GitHub Repositories</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={DEVELOPER_PROFILE.portfolioV1Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-[#C6CDD4] hover:text-[#FF7E36] transition-colors"
              >
                <span>Visit Original HTML/CSS Portfolio</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
