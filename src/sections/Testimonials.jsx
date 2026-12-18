import React from 'react';
import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND } from '../config/brand';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-spacing bg-pale-sage/45 border-y border-linen-grey"
    >
      <div className="container-leo space-y-10">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Sample Customer Testimonials"
            title="Meaningful Experiences, Thoughtfully Presented."
            description="Illustrative perspective statements reflecting the clarity families, professionals, office coordinators and students value when planning a move."
          />
          <p className="inline-flex items-center gap-2 rounded-xl border border-linen-grey bg-warm-white px-4 py-2.5 text-xs text-muted-stone shrink-0">
            <Info className="w-4 h-4 text-evergreen shrink-0" aria-hidden="true" />
            <span>{BRAND.notices.testimonialsNotice}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="rounded-2xl border border-linen-grey bg-warm-white p-6 shadow-card flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <Quote className="w-7 h-7 text-sunset-coral/75" aria-hidden="true" />
                <p className="font-editorial text-sm sm:text-base leading-relaxed text-deep-ink">
                  “{item.quote}”
                </p>
              </div>
              <footer className="pt-4 border-t border-linen-grey">
                <p className="font-heading text-sm font-semibold text-evergreen">{item.persona}</p>
                <p className="text-[11px] text-muted-stone mt-0.5">
                  Illustrative Demonstration Persona
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
