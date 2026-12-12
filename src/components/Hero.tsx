import { useState } from 'react';
import { ArrowRight, Github } from 'lucide-react';
import { DEVELOPER_PROFILE, HERO_METRICS } from '../data/portfolioData';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden bg-[#060708] pt-28 pb-14 sm:pt-32 sm:pb-20">
      {/* Captivating Hero Background with Responsive Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        {!imgFailed ? (
          <img
            src={DEVELOPER_PROFILE.heroBackground}
            alt="Dark architectural studio space lit with Xbox green and orange rim light"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-[72%_35%] opacity-90 sm:object-center sm:opacity-80"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[radial-gradient(ellipse_at_top_right,_rgba(16,124,16,0.28),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(255,107,26,0.2),_transparent_50%)] bg-[#060708]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#060708]/65 via-[#060708]/45 to-[#060708] md:bg-gradient-to-r md:from-[#060708]/95 md:via-[#060708]/75 md:to-[#060708]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060708] via-transparent to-[#060708]/55"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl py-6 sm:py-10 lg:py-14">
          <p className="text-sm font-medium tracking-wide text-[#45D645]">
            {DEVELOPER_PROFILE.fullName}
            <span className="mx-2 text-[#525A63]" aria-hidden="true">·</span>
            <span className="text-[#FF7E36]">{DEVELOPER_PROFILE.role}</span>
            <span className="mx-2 text-[#525A63]" aria-hidden="true">·</span>
            <span className="text-[#9BA3AC]">{DEVELOPER_PROFILE.location}</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
            Building responsive web interfaces engineered for clarity and speed.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#C6CDD4] sm:text-lg">
            I am a Computer Science student at the University of Ilorin crafting clean, interactive
            web experiences with HTML, CSS, JavaScript, and modern React workflows—pairing
            disciplined layout structure with bold visual contrast.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#107C10] px-6 py-3 text-sm font-semibold text-white hover:bg-[#169616] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2C333B] bg-[#0D1014]/85 px-6 py-3 text-sm font-semibold text-white hover:border-[#FF6B1A] hover:text-[#FF8A47] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
            </a>

            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-medium text-[#B8C0C8] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4 text-[#45D645]" aria-hidden="true" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip below Hero */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#1D2329] pt-8 lg:grid-cols-4 lg:gap-6">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[#1B2026] bg-[#0B0D10]/90 p-5"
            >
              <p
                className={`font-display text-2xl font-bold tabular-nums sm:text-3xl ${
                  idx % 2 === 0 ? 'text-[#3BD93B]' : 'text-[#FF7E36]'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">{metric.label}</p>
              <p className="mt-0.5 text-xs text-[#8D96A0]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
