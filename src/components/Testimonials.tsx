import { TESTIMONIALS } from '../data/portfolioData';

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-[#161A1F] bg-[#060708] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#FF7E36]">Testimonials</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
            Feedback from mentors, designers, and engineering peers.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9BA3AC]">
            Notes from collaborators who have reviewed my code structure, responsiveness, and
            delivery speed across academic and independent web builds.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#1C2228] bg-[#0B0D10] p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-semibold text-[#45D645]">
                  {item.outcome}
                </p>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#D5DCE2] sm:text-base">
                  "{item.quote}"
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#181D23] pt-4">
                <p className="font-display text-base font-bold text-white">{item.name}</p>
                <p className="mt-0.5 text-xs text-[#9BA3AC]">
                  {item.role}
                  <span className="mx-1.5 text-[#4B535D]" aria-hidden="true">·</span>
                  <span className={idx % 2 === 1 ? 'text-[#FF8A47]' : 'text-[#9BA3AC]'}>
                    {item.organization}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
