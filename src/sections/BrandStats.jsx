import React from 'react';
import { Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const STATS = [
  { figure: '12+', label: 'Relocation Service Categories' },
  { figure: '20+', label: 'Illustrative Service Locations' },
  { figure: '50+', label: 'Example Moving Team Size' },
  { figure: '12+ Years', label: 'Illustrative Industry Experience' },
];

export default function BrandStats() {
  return (
    <section
      id="capabilities"
      aria-label="Sample relocation capabilities"
      className="bg-evergreen text-warm-white py-14 sm:py-20"
    >
      <div className="container-leo space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-soft-gold mb-2">
              Sample Relocation Capabilities
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-warm-white">
              Illustrative Scale for Client Presentations
            </h2>
          </div>
          <p className="inline-flex items-start gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs text-warm-sand max-w-md">
            <Info className="w-4 h-4 text-soft-gold shrink-0 mt-0.5" aria-hidden="true" />
            <span>{BRAND.notices.statsNotice}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="py-5 sm:py-2 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="font-heading text-3xl sm:text-4xl font-bold text-soft-gold tracking-tight">
                {stat.figure}
              </p>
              <p className="mt-2 text-sm font-medium text-warm-white/90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
