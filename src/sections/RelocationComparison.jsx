import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const COMPARISON_ROWS = [
  {
    consideration: 'General Journey',
    local: 'Within a nearby service area',
    intercity: 'Between different cities',
  },
  {
    consideration: 'Packing Requirements',
    local: 'Depends on belongings',
    intercity: 'Depends on belongings and journey',
  },
  {
    consideration: 'Transportation Planning',
    local: 'Local coordination',
    intercity: 'Longer-distance coordination',
  },
  {
    consideration: 'Delivery Arrangements',
    local: 'Destination-specific',
    intercity: 'Destination-side coordination',
  },
  {
    consideration: 'Quote Requirements',
    local: 'Professional assessment',
    intercity: 'Professional assessment',
  },
];

export default function RelocationComparison() {
  return (
    <section id="relocation-comparison" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Local & Intercity Relocation"
            title="Across the Street or Across Cities."
            description="Compare the practical planning differences between moving within the same residential area and coordinating a move between cities."
          />
        </div>

        {/* Two Realistic Photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure
            data-aos="fade-up"
            className="rounded-2xl border border-linen-grey bg-natural-cream/45 overflow-hidden shadow-card"
          >
            <div className="image-zoom-container aspect-[16/10] overflow-hidden bg-natural-cream">
              <img
                src="/images/service-local.webp"
                alt="Local apartment relocation team carrying sealed cartons along a bright walkway"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-5">
              <p className="font-heading text-lg font-semibold text-deep-ink">
                Local Apartment &amp; Neighbourhood Shifting
              </p>
              <p className="mt-1 text-sm text-muted-stone">
                Focused on clear building access, compact room-by-room wrapping and coordinated
                short-distance transport.
              </p>
            </figcaption>
          </figure>

          <figure
            data-aos="fade-up"
            data-aos-delay="80"
            className="rounded-2xl border border-linen-grey bg-natural-cream/45 overflow-hidden shadow-card"
          >
            <div className="image-zoom-container aspect-[16/10] overflow-hidden bg-natural-cream">
              <img
                src="/images/service-intercity.webp"
                alt="Closed-body moving vehicle parked neatly outside a residential driveway for intercity relocation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-5">
              <p className="font-heading text-lg font-semibold text-deep-ink">
                Intercity Household Transportation Concept
              </p>
              <p className="mt-1 text-sm text-muted-stone">
                Emphasises multi-layer protective wrapping, systematic carton sealing and
                cross-city arrival coordination.
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Accessible Comparison Table */}
        <div
          data-aos="fade-up"
          className="overflow-x-auto rounded-2xl border border-linen-grey bg-warm-white shadow-soft"
        >
          <table className="w-full min-w-[540px] text-left border-collapse">
            <caption className="sr-only">
              Comparison of Local Relocation and Intercity Relocation considerations
            </caption>
            <thead>
              <tr className="bg-evergreen text-warm-white">
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold">
                  Moving Consideration
                </th>
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold">
                  Local Relocation
                </th>
                <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold">
                  Intercity Relocation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linen-grey text-sm">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr
                  key={row.consideration}
                  className={idx % 2 === 1 ? 'bg-natural-cream/40' : 'bg-warm-white'}
                >
                  <th scope="row" className="px-6 py-4 font-semibold text-deep-ink">
                    {row.consideration}
                  </th>
                  <td className="px-6 py-4 text-muted-stone">{row.local}</td>
                  <td className="px-6 py-4 text-muted-stone">{row.intercity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="flex items-start gap-2 text-xs sm:text-sm text-muted-stone">
          <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Actual moving costs, packing requirements and delivery schedules depend on individual
            circumstances. No guaranteed delivery times or fixed prices are offered.
          </span>
        </p>
      </div>
    </section>
  );
}
