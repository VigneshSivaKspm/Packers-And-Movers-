import React from 'react';
import { Compass, Eye } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="section-spacing bg-warm-white">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div data-aos="fade-up" className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Packers & Movers"
              title="Because Moving Is About More Than Belongings."
            />

            <div className="space-y-4 text-base leading-relaxed text-muted-stone">
              <p>
                LEO Packers &amp; Movers represents a contemporary relocation company concept
                inspired by the importance of helping people transition between homes, workplaces
                and new opportunities.
              </p>
              <p>
                Our demonstration services showcase thoughtful packing, organised transportation and
                relocation planning concepts developed around the practical requirements of
                households and businesses.
              </p>
              <p>
                From preparing everyday belongings to coordinating a broader relocation experience,
                LEO Packers &amp; Movers presents an approachable service philosophy centred on
                organisation, communication and individual customer requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-linen-grey bg-natural-cream/55 p-5 space-y-2">
                <div className="inline-flex items-center gap-2 text-evergreen font-heading text-sm font-semibold">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Mission</span>
                </div>
                <p className="text-sm leading-relaxed text-deep-ink/85">
                  To demonstrate a professional relocation experience focused on thoughtful planning,
                  suitable handling considerations and customer-friendly service information.
                </p>
              </div>

              <div className="rounded-2xl border border-linen-grey bg-pale-sage/55 p-5 space-y-2">
                <div className="inline-flex items-center gap-2 text-evergreen font-heading text-sm font-semibold">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Vision</span>
                </div>
                <p className="text-sm leading-relaxed text-deep-ink/85">
                  To represent a modern moving service destination that encourages confidence and
                  organisation throughout the relocation journey.
                </p>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-6 space-y-4">
            <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-elevated aspect-[16/10] bg-natural-cream">
              <img
                src="/images/about-family.webp"
                alt="Happy Indian family in a sunlit newly arranged living room beside neat unpacked moving cartons"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-editorial italic text-sm text-muted-stone text-center">
              “A well-organised move leaves room to enjoy the moment you step into your new home.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
