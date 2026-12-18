import React from 'react';
import { Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const OFFICE_SERVICES = [
  'Office furniture preparation',
  'Computer and equipment coordination',
  'Commercial packing',
  'Document organisation',
  'Workspace relocation planning',
  'Destination-side placement concepts',
  'Department-based organisation',
];

export default function OfficeRelocation() {
  return (
    <section id="office-relocation" className="section-spacing bg-forest-charcoal text-warm-white">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-aos="fade-right" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Office & Corporate Relocation"
              title="Helping Businesses Prepare for Their Next Workspace."
              description="Structured commercial relocation concepts designed around organised desks, labelled workspace cartons, computer preparation and clear departmental setup."
              dark
            />

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {OFFICE_SERVICES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-warm-white/95"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-soft-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sunset-coral px-6 py-3.5 text-sm font-semibold text-warm-white hover:bg-sunset-coral-dark btn-transition shadow-sm"
              >
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>Explore Office Relocation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-warm-sand/75 max-w-xs">
                Commercial timelines and outcomes depend on workspace size and real provider
                planning; zero downtime is not guaranteed.
              </p>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="80" className="lg:col-span-6">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-white/15 shadow-elevated aspect-[16/10] bg-evergreen-dark">
              <img
                src="/images/service-office.webp"
                alt="Bright commercial workspace with neatly packed office cartons, wrapped chairs and padded computer monitors"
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
