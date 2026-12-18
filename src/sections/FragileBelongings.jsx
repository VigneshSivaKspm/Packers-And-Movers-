import React from 'react';
import { ShieldAlert, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const FRAGILE_ITEMS = [
  'Glassware',
  'Decorative items',
  'Mirrors',
  'Framed artwork',
  'Household electronics',
  'Small appliances',
  'Delicate furniture finishes',
  'Sentimental belongings',
];

export default function FragileBelongings() {
  return (
    <section id="fragile-belongings" className="section-spacing bg-natural-cream/70 border-y border-linen-grey">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Fragile & Valuable Belongings"
              title="Thoughtful Attention to the Details That Matter."
              description="Delicate household pieces and sentimental keepsakes call for specialist assessment, suitable protective materials and unhurried handling."
            />

            <div className="grid grid-cols-2 gap-3">
              {FRAGILE_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-linen-grey bg-warm-white px-4 py-3 text-sm font-medium text-deep-ink shadow-xs"
                >
                  <Sparkles className="w-4 h-4 text-sunset-coral shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-linen-grey bg-warm-white p-5 space-y-2.5 text-xs sm:text-sm text-muted-stone">
              <div className="flex items-start gap-2.5 text-deep-ink font-medium">
                <ShieldAlert className="w-5 h-5 text-sunset-coral shrink-0 mt-0.5" aria-hidden="true" />
                <span>Important Handling &amp; Insurance Notice</span>
              </div>
              <p>
                Fragile or high-value goods may require specialist assessment, suitable protective
                materials and appropriate handling. No item protection guarantee or actual
                insurance coverage is offered or claimed on this demonstration site.
              </p>
              <p>
                Customers are advised not to transport cash, irreplaceable personal documents or
                valuable jewellery through ordinary moving services, and to discuss special
                requirements directly with an appropriate real service provider.
              </p>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-6">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[4/3] bg-warm-white">
              <img
                src="/images/service-fragile.webp"
                alt="Careful wrapping of crystal glassware and framed artwork with bubble cushioning and kraft tissue"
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
