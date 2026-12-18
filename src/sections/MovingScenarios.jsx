import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { MOVING_SCENARIOS } from '../data/testimonials';

export default function MovingScenarios() {
  return (
    <section
      id="moving-scenarios"
      className="section-spacing bg-natural-cream/65 border-b border-linen-grey"
    >
      <div className="container-leo space-y-10">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Moving Scenario Showcase"
            title="Different Moves. Different New Beginnings."
            description="Three fictional relocation case-study concepts illustrating how residential, commercial and intercity moves can be structured."
          />
          <p className="inline-flex items-center gap-2 rounded-xl border border-linen-grey bg-warm-white px-4 py-2.5 text-xs text-muted-stone shrink-0">
            <Info className="w-4 h-4 text-evergreen shrink-0" aria-hidden="true" />
            <span>Fictional demonstration scenarios — not verified client projects.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MOVING_SCENARIOS.map((scenario, idx) => (
            <article
              key={scenario.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="rounded-2xl border border-linen-grey bg-warm-white overflow-hidden shadow-soft card-lift flex flex-col"
            >
              <div className="image-zoom-container aspect-[16/10] overflow-hidden bg-natural-cream">
                <img
                  src={scenario.image}
                  alt={scenario.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col space-y-4">
                <span className="inline-block w-fit rounded-lg bg-pale-sage px-3 py-1 text-[11px] font-semibold text-evergreen">
                  {scenario.tag}
                </span>
                <h3 className="font-heading text-xl font-semibold text-deep-ink">
                  {scenario.title}
                </h3>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
                      Illustrative Requirement
                    </p>
                    <p className="mt-1 text-deep-ink/90">{scenario.requirement}</p>
                  </div>
                  <div className="pt-2 border-t border-linen-grey">
                    <p className="text-xs font-semibold uppercase tracking-wider text-evergreen flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sunset-coral" aria-hidden="true" />
                      <span>Demonstrated Approach</span>
                    </p>
                    <p className="mt-1 text-muted-stone leading-relaxed">{scenario.approach}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
