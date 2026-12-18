import React from 'react';
import { Archive, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const STORAGE_APPS = [
  'Temporary household storage',
  'Furniture storage concepts',
  'Office equipment storage',
  'Transitional relocation storage',
  'Organised packed-item storage',
];

export default function Storage() {
  return (
    <section id="storage" className="section-spacing bg-warm-white">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Storage & Temporary Holding"
              title="Extra Flexibility Between Moves."
              description="When move-out and move-in dates do not align, transitional holding concepts help keep packed household cartons and wrapped furniture neatly organised."
            />

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STORAGE_APPS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-linen-grey bg-natural-cream/50 px-4 py-3 text-sm font-medium text-deep-ink"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-linen-grey bg-natural-cream/40 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-muted-stone">
              <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Actual storage suitability depends on verified facility conditions, permitted goods,
                access requirements and relevant arrangements. No warehouse ownership, climate
                control or surveillance claims are made.
              </span>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-evergreen px-6 py-3.5 text-sm font-semibold text-warm-white hover:bg-evergreen-dark btn-transition shadow-sm"
            >
              <Archive className="w-4 h-4" aria-hidden="true" />
              <span>Explore Storage Solutions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-6">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[16/10] bg-natural-cream">
              <img
                src="/images/service-storage.webp"
                alt="Clean indoor storage space with palletised moving cartons and blanket-wrapped furniture"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
