import React from 'react';
import {
  UserCheck,
  Package,
  ListChecks,
  Compass,
  FileSpreadsheet,
  MessageSquareHeart,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    icon: UserCheck,
    title: 'Personalised Moving Concepts',
    desc: 'Explore service types suited to different residential and commercial relocation requirements.',
  },
  {
    icon: Package,
    title: 'Packing-Focused Presentation',
    desc: 'Understand relevant preparation and packaging considerations.',
  },
  {
    icon: ListChecks,
    title: 'Clear Moving Stages',
    desc: 'Explore the conceptual relocation journey from preparation through destination-side arrangements.',
  },
  {
    icon: Compass,
    title: 'Flexible Service Discovery',
    desc: 'Different illustrative options for local, intercity and specialised moving requirements.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Transparent Quote Considerations',
    desc: 'Clear information about relevant factors that may affect actual moving quotations.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Customer-Focused Communication',
    desc: 'A professional moving experience centred on individual requirements and clear information.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-spacing bg-warm-white">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Why Choose LEO Packers & Movers"
              title="A More Thoughtfully Organised Moving Experience."
              description="Our demonstration approach highlights clarity, calm preparation and practical relocation guidance rather than exaggerated claims."
            />

            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[4/3] bg-natural-cream">
              <img
                src="/images/gallery-new-home.webp"
                alt="Family relaxing happily in a newly furnished bright living space after an organised relocation"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ADVANTAGES.map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={title}
                data-aos="fade-up"
                data-aos-delay={idx * 65}
                className="rounded-2xl border border-linen-grey bg-natural-cream/45 p-6 shadow-card card-lift space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-pale-sage flex items-center justify-center text-evergreen">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ink">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-stone">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
