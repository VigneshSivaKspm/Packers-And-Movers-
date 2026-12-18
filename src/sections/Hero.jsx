import React from 'react';
import { ArrowRight, Sparkles, Home, Building2, Package, MapPin } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Home, label: 'Home Relocation' },
  { icon: Building2, label: 'Office Shifting' },
  { icon: Package, label: 'Professional Packing Concepts' },
  { icon: MapPin, label: 'Intercity Moving' },
];

export default function Hero() {
  return (
    <section id="home" className="relative bg-warm-white pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 overflow-hidden">
      <div className="container-leo">
        {/* Asymmetric Lifestyle Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Warm Ivory Text Panel (appears above image on mobile) */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-2xl bg-natural-cream/75 border border-linen-grey p-6 sm:p-8 lg:p-10 shadow-soft relative z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-lg bg-pale-sage px-3 py-1.5 text-xs font-semibold text-evergreen mb-5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>New Beginnings, Carefully Delivered</span>
            </div>

            <h1 className="font-heading text-[2rem] sm:text-[2.5rem] lg:text-[2.95rem] font-bold leading-[1.12] tracking-tight text-deep-ink">
              Moving Homes.
              <span className="block text-evergreen mt-1">Creating New Beginnings.</span>
            </h1>

            <p className="mt-5 text-base sm:text-[1.0625rem] leading-relaxed text-muted-stone">
              Discover thoughtfully organised packing, transportation and relocation concepts
              designed to make your next move feel simpler and more manageable.
            </p>

            {/* Staggered CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#moving-planner"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-evergreen px-6 py-3.5 text-sm font-semibold text-warm-white hover:bg-evergreen-dark btn-transition shadow-sm"
              >
                <span>Plan Your Move</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-linen-grey bg-warm-white px-6 py-3.5 text-sm font-semibold text-deep-ink hover:bg-warm-sand/45 btn-transition"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Subtle illustrated moving-route connector */}
            <div className="mt-7 pt-6 border-t border-linen-grey">
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-stone mb-3">
                <span>Careful Preparation</span>
                <svg viewBox="0 0 120 14" className="w-24 h-3.5" aria-hidden="true">
                  <path
                    d="M 4 7 Q 60 1, 116 7"
                    fill="none"
                    stroke="#175D50"
                    strokeWidth="1.6"
                    className="route-dash-animate"
                  />
                  <circle cx="4" cy="7" r="2.8" fill="#175D50" />
                  <circle cx="116" cy="7" r="2.8" fill="#E57D5E" />
                </svg>
                <span>Welcoming Arrival</span>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-xs sm:text-sm font-medium text-deep-ink"
                  >
                    <span className="w-7 h-7 rounded-lg bg-warm-white border border-linen-grey flex items-center justify-center text-evergreen shrink-0">
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Large Residential Moving Photograph + Smaller Detail Photo */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7 relative">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[16/10] bg-natural-cream">
              <img
                src="/images/hero-family.webp"
                alt="Contemporary Indian family preparing for relocation in a sunlit modern home with neatly stacked moving cartons and uniformed movers"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Smaller detail photograph showing carefully packed belongings */}
            <div className="hidden sm:block sm:w-64 lg:w-72 rounded-2xl border-4 border-warm-white bg-warm-white shadow-elevated overflow-hidden mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-6 lg:-left-10">
              <div className="image-zoom-container aspect-[4/3] overflow-hidden bg-natural-cream">
                <img
                  src="/images/hero-detail.webp"
                  alt="Close-up of carefully packed household belongings inside corrugated cartons with kraft wrapping paper"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5 bg-warm-white">
                <p className="font-heading text-xs font-semibold text-deep-ink">
                  Thoughtful Carton Organisation
                </p>
                <p className="text-[11px] text-muted-stone">
                  Room-wise wrapping &amp; cushioning concepts
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
