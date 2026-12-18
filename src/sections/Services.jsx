import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../data/services';

export default function Services() {
  const featuredHome = SERVICES.find((s) => s.tier === 'featured-home');
  const featuredOffice = SERVICES.find((s) => s.tier === 'featured-office');
  const coreServices = SERVICES.filter((s) => s.tier === 'core');
  const specialisedServices = SERVICES.filter((s) => s.tier === 'specialised');

  return (
    <section id="services" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-14">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Relocation Portfolio"
            title="Everything You Need for Your Next Move."
            description="Explore a comprehensive relocation service portfolio covering household belongings, commercial workspaces, professional packing and transportation requirements."
          />
        </div>

        {/* 1. Featured Household Relocation — Full-width Editorial Composition */}
        {featuredHome && (
          <article
            id={`service-${featuredHome.id}`}
            data-aos="fade-up"
            className="rounded-2xl border border-linen-grey bg-natural-cream/55 overflow-hidden shadow-soft grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-7 image-zoom-container aspect-[16/10] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-natural-cream">
              <img
                src={featuredHome.image}
                alt={featuredHome.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <span className="inline-flex items-center gap-1.5 w-fit rounded-lg bg-pale-sage px-3 py-1 text-xs font-semibold text-evergreen mb-4">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Signature Residential Concept</span>
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-deep-ink">
                {featuredHome.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-stone">
                {featuredHome.description}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {featuredHome.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-deep-ink">
                    <Check className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {/* Core Residential & Packing Services (4 items) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-linen-grey pb-3">
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-deep-ink">
              Core Moving &amp; Packing Solutions
            </h3>
            <span className="text-xs font-medium text-muted-stone">
              Local shifting, intercity coordination, packing &amp; furniture handling
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((svc, idx) => (
              <div key={svc.id} data-aos="fade-up" data-aos-delay={idx * 70}>
                <ServiceCard service={svc} />
              </div>
            ))}
          </div>
        </div>

        {/* Distinct Office Relocation Composition */}
        {featuredOffice && (
          <article
            id={`service-${featuredOffice.id}`}
            data-aos="fade-up"
            className="rounded-2xl bg-forest-charcoal text-warm-white overflow-hidden shadow-elevated grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
              <span className="inline-block w-fit rounded-lg bg-evergreen px-3 py-1 text-xs font-semibold text-soft-gold mb-4">
                Commercial &amp; Workspace Concept
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-warm-white">
                {featuredOffice.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-warm-sand/85">
                {featuredOffice.description}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featuredOffice.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-warm-white/90">
                    <Check className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 image-zoom-container aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden order-1 lg:order-2">
              <img
                src={featuredOffice.image}
                alt={featuredOffice.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </article>
        )}

        {/* Secondary / Specialised Moving Group (6 items in compact informational groups) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-linen-grey pb-3">
            <h3 className="font-heading text-lg sm:text-xl font-semibold text-deep-ink">
              Specialised Relocation, Handling &amp; Storage Concepts
            </h3>
            <span className="text-xs font-medium text-muted-stone">
              Vehicle, loading, unpacking, storage, fragile care &amp; student moves
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialisedServices.map((svc, idx) => (
              <div key={svc.id} data-aos="fade-up" data-aos-delay={(idx % 3) * 70}>
                <ServiceCard service={svc} variant="compact" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
