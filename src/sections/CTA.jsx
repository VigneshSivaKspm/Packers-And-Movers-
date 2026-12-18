import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section
      id="final-cta"
      className="section-spacing bg-natural-cream/75 border-y border-linen-grey"
    >
      <div className="container-leo">
        <div className="rounded-2xl border border-linen-grey bg-warm-white overflow-hidden shadow-elevated grid grid-cols-1 lg:grid-cols-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 p-7 sm:p-10 lg:p-14 space-y-6">
            <span className="inline-block rounded-lg bg-pale-sage px-3 py-1 text-xs font-semibold text-evergreen">
              Moving Your World with Care.
            </span>

            <h2 className="font-heading text-2xl sm:text-4xl font-bold leading-[1.16] text-deep-ink">
              Your New Beginning
              <span className="block text-evergreen mt-1">Starts with a Thoughtful Move.</span>
            </h2>

            <p className="text-base leading-relaxed text-muted-stone">
              Explore relocation solutions that bring together packing, transportation and practical
              moving preparation around your individual requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#moving-planner"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-evergreen px-6 py-3.5 text-sm font-semibold text-warm-white hover:bg-evergreen-dark btn-transition shadow-sm"
              >
                <span>Plan Your Move</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sunset-coral px-6 py-3.5 text-sm font-semibold text-warm-white hover:bg-sunset-coral-dark btn-transition shadow-sm"
              >
                <span>Request Moving Information</span>
              </a>
            </div>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-6 image-zoom-container aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] overflow-hidden bg-natural-cream"
          >
            <img
              src="/images/about-family.webp"
              alt="Family standing comfortably in a welcoming sunlit new home with neatly arranged moving cartons"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
