import React from 'react';
import { MapPin, Phone, Mail, Clock, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoMovingEnquiry from '../components/DemoMovingEnquiry';
import { BRAND } from '../config/brand';

export default function Contact() {
  return (
    <section id="contact" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Contact & Moving Quotation Enquiry"
            title="Let's Talk About Your Next Move."
            description="Review how a moving enquiry and service-centre contact section are presented in this frontend-only demonstration."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Placeholder Contact Details + Static Location Card */}
          <div data-aos="fade-up" className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-linen-grey bg-natural-cream/55 p-6 sm:p-8 shadow-card space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-linen-grey">
                <h3 className="font-heading text-lg font-semibold text-deep-ink">
                  {BRAND.name}
                </h3>
                <span className="rounded-lg bg-warm-white border border-linen-grey px-2.5 py-1 text-[11px] font-semibold text-evergreen">
                  Fictional Placeholders
                </span>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
                      Sample Address
                    </p>
                    <p className="text-deep-ink font-medium mt-0.5">{BRAND.contact.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
                      Placeholder Phone
                    </p>
                    <p className="text-deep-ink font-medium mt-0.5">{BRAND.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
                      Sample Email
                    </p>
                    <a
                      href={`mailto:${BRAND.contact.email}`}
                      className="text-evergreen font-medium hover:underline mt-0.5 inline-block"
                    >
                      {BRAND.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
                      Sample Operating Hours
                    </p>
                    <p className="text-deep-ink font-medium mt-0.5">{BRAND.contact.hours}</p>
                  </div>
                </li>
              </ul>

              <p className="flex items-start gap-2 text-xs text-muted-stone pt-3 border-t border-linen-grey">
                <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.contact.placeholderNotice}</span>
              </p>
            </div>

            {/* Static Relocation-Centre Location Placeholder (no mapping API) */}
            <div className="rounded-2xl border border-linen-grey bg-pale-sage/55 p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-evergreen">
                  Static Location Placeholder
                </span>
                <span className="text-[11px] text-muted-stone">No Live Map API</span>
              </div>
              <div className="rounded-xl border border-linen-grey bg-warm-white p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-evergreen text-warm-white flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-deep-ink">
                    Sample Relocation Service Centre
                  </p>
                  <p className="text-xs text-muted-stone mt-0.5">
                    Tamil Nadu, India · Illustrative presentation location only
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Static Demonstration Enquiry Interface */}
          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-7">
            <DemoMovingEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}
