import React from 'react';
import {
  Boxes,
  Package,
  Route,
  Building,
  Armchair,
  Truck,
  Sparkles,
  Archive,
  MapPin,
  Info,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const COST_FACTORS = [
  {
    icon: Boxes,
    title: 'General Quantity of Belongings',
    desc: 'Overall room count, furniture volume and carton numbers shape crew and vehicle planning.',
  },
  {
    icon: Package,
    title: 'Packing Requirements',
    desc: 'Extent of wrapping materials, corrugated cartons and cushioning needed.',
  },
  {
    icon: Route,
    title: 'Transport Distance',
    desc: 'Whether the journey is local within the city or across intercity routes.',
  },
  {
    icon: Building,
    title: 'Property Access',
    desc: 'Floor level, elevator availability, staircase turns and parking proximity.',
  },
  {
    icon: Armchair,
    title: 'Furniture Preparation',
    desc: 'Dismantling, padded covering and re-placement requirements for larger items.',
  },
  {
    icon: Truck,
    title: 'Loading and Unloading Requirements',
    desc: 'Team size and handling equipment required at origin and destination.',
  },
  {
    icon: Sparkles,
    title: 'Special Handling Needs',
    desc: 'Extra consideration for glassware, mirrors, artwork or sensitive electronics.',
  },
  {
    icon: Archive,
    title: 'Temporary Storage Requirements',
    desc: 'Optional transitional holding if move-in dates are separated.',
  },
  {
    icon: MapPin,
    title: 'Destination-Side Arrangements',
    desc: 'Unpacking assistance and room-by-room placement preferences.',
  },
];

const DEMO_QUOTE_ROWS = [
  { item: 'Packing Requirements', status: 'Assessment Needed' },
  { item: 'Transportation', status: 'Quote Required' },
  { item: 'Loading and Unloading', status: 'Quote Required' },
  { item: 'Special Handling', status: 'If Applicable' },
  { item: 'Storage', status: 'Optional Consideration' },
];

export default function CostConsiderations() {
  return (
    <section id="cost-considerations" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Relocation Cost Considerations"
            title="Understand What Goes into a Moving Quote."
            description="Every home and office move has different requirements. These practical considerations illustrate how real relocation quotations are typically evaluated."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 9 Cost Factors Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {COST_FACTORS.map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="rounded-2xl border border-linen-grey bg-natural-cream/40 p-4 sm:p-5 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-pale-sage flex items-center justify-center text-evergreen">
                  <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-deep-ink">{title}</h3>
                <p className="text-xs leading-relaxed text-muted-stone">{desc}</p>
              </div>
            ))}
          </div>

          {/* Demonstration Quote Layout */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-5 rounded-2xl border border-linen-grey bg-natural-cream/65 p-6 sm:p-8 shadow-soft space-y-5"
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-linen-grey">
              <h3 className="font-heading text-lg font-semibold text-deep-ink">
                Demonstration Quote Structure
              </h3>
              <span className="rounded-lg bg-warm-white border border-linen-grey px-2.5 py-1 text-xs font-semibold text-evergreen">
                No Live Pricing
              </span>
            </div>

            <dl className="divide-y divide-linen-grey">
              {DEMO_QUOTE_ROWS.map((row) => (
                <div key={row.item} className="py-3.5 flex items-center justify-between gap-4 text-sm">
                  <dt className="font-medium text-deep-ink">{row.item}</dt>
                  <dd className="font-semibold text-evergreen">{row.status}</dd>
                </div>
              ))}
              <div className="pt-4 flex items-center justify-between gap-4 text-base font-heading font-bold text-deep-ink">
                <dt>Total Quote</dt>
                <dd className="text-sunset-coral">Not Calculated</dd>
              </div>
            </dl>

            <div className="rounded-xl bg-warm-white border border-linen-grey p-4 flex items-start gap-2.5 text-xs text-muted-stone">
              <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                No actual moving price is generated. A real quotation depends on verified service
                requirements and professional assessment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
