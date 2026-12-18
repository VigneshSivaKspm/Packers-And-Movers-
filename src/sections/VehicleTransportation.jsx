import React from 'react';
import { Car, Bike, Layers, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const VEHICLE_CATEGORIES = [
  {
    icon: Car,
    title: 'Car Transportation',
    description:
      'Conceptual transportation arrangements for suitable passenger vehicles using appropriate loading ramps and wheel restraints.',
  },
  {
    icon: Bike,
    title: 'Two-Wheeler Transportation',
    description:
      'Conceptual transport arrangements for motorcycles and scooters with protective covering and upright securing considerations.',
  },
  {
    icon: Layers,
    title: 'Combined Relocation Requirements',
    description:
      'Illustrative coordination for customers exploring both household belongings and personal vehicle transportation together.',
  },
];

export default function VehicleTransportation() {
  return (
    <section
      id="vehicle-transportation"
      className="section-spacing bg-natural-cream/65 border-y border-linen-grey"
    >
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 order-2 lg:order-1">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[16/10] bg-warm-white">
              <img
                src="/images/service-vehicle.webp"
                alt="Clean enclosed vehicle carrier loading bay with passenger car secured using wheel chocks and straps"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Vehicle Transportation"
              title="Your Vehicle, Part of the Moving Journey."
              description="Explore conceptual transport arrangements for personal cars and two-wheelers alongside household relocation planning."
            />

            <div className="space-y-4">
              {VEHICLE_CATEGORIES.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-linen-grey bg-warm-white p-5 shadow-card"
                >
                  <div className="w-11 h-11 rounded-xl bg-pale-sage flex items-center justify-center text-evergreen shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-deep-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-stone">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-linen-grey bg-warm-white p-4 flex items-start gap-2.5 text-xs sm:text-sm text-muted-stone">
              <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Actual vehicle transportation depends on vehicle characteristics, legal
                requirements, documentation, equipment suitability and real service provider
                arrangements. Carrier availability, vehicle protection guarantees and transport
                pricing are not claimed.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
