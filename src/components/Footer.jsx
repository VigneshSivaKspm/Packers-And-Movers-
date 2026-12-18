import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Share2, Globe, MessageCircle } from 'lucide-react';
import { BRAND } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  const [logoSrc, setLogoSrc] = useState(BRAND.logoLocal);

  return (
    <footer className="bg-forest-charcoal text-warm-sand pt-16 pb-8 border-t border-white/10">
      <div className="container-leo">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logoSrc}
                onError={() => {
                  if (logoSrc !== BRAND.logoFallback) setLogoSrc(BRAND.logoFallback);
                }}
                alt="LEO Packers & Movers official logo"
                className="h-11 w-auto object-contain shrink-0"
              />
              <div>
                <p className="font-heading text-lg font-bold text-warm-white">
                  {BRAND.name}
                </p>
                <p className="text-xs text-soft-gold font-medium">{BRAND.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-warm-sand/80 max-w-sm">
              A demonstration relocation company showcasing organised packing, transportation and
              customer-focused moving solutions for homes and businesses.
            </p>
            <div className="flex items-center gap-2.5 pt-1" aria-label="Demonstration social placeholders">
              <span
                title="Demonstration Social Placeholder"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-warm-sand/75"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                title="Demonstration Social Placeholder"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-warm-sand/75"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                title="Demonstration Social Placeholder"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-warm-sand/75"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Column 2 — Moving Services */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-warm-white">
              Moving Services
            </h3>
            <ul className="space-y-2 text-sm text-warm-sand/80">
              <li>
                <a href="#service-household-relocation" className="hover:text-warm-white transition-colors">
                  Household Relocation
                </a>
              </li>
              <li>
                <a href="#service-local-home-shifting" className="hover:text-warm-white transition-colors">
                  Local Shifting
                </a>
              </li>
              <li>
                <a href="#service-intercity-relocation" className="hover:text-warm-white transition-colors">
                  Intercity Moving
                </a>
              </li>
              <li>
                <a href="#office-relocation" className="hover:text-warm-white transition-colors">
                  Office Relocation
                </a>
              </li>
              <li>
                <a href="#service-furniture-transportation" className="hover:text-warm-white transition-colors">
                  Furniture Transportation
                </a>
              </li>
              <li>
                <a href="#packing-materials" className="hover:text-warm-white transition-colors">
                  Packing Services
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Additional Solutions */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-warm-white">
              Additional Solutions
            </h3>
            <ul className="space-y-2 text-sm text-warm-sand/80">
              <li>
                <a href="#vehicle-transportation" className="hover:text-warm-white transition-colors">
                  Vehicle Relocation
                </a>
              </li>
              <li>
                <a href="#service-loading-unloading" className="hover:text-warm-white transition-colors">
                  Loading and Unloading
                </a>
              </li>
              <li>
                <a href="#storage" className="hover:text-warm-white transition-colors">
                  Storage Concepts
                </a>
              </li>
              <li>
                <a href="#fragile-belongings" className="hover:text-warm-white transition-colors">
                  Fragile Item Packing
                </a>
              </li>
              <li>
                <a href="#service-unpacking-placement" className="hover:text-warm-white transition-colors">
                  Unpacking Concepts
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Customer Information & Placeholder Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-warm-white">
              Customer Information
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-warm-sand/80">
              <li>
                <a href="#about" className="hover:text-warm-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#moving-process" className="hover:text-warm-white transition-colors">
                  Moving Process
                </a>
              </li>
              <li>
                <a href="#moving-guide" className="hover:text-warm-white transition-colors">
                  Moving Checklist
                </a>
              </li>
              <li>
                <a href="#service-areas" className="hover:text-warm-white transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-warm-white transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-warm-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-warm-sand/80">
              <p className="font-semibold text-soft-gold">Demonstration Contact Placeholders</p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-sunset-coral" aria-hidden="true" />
                <span>{BRAND.contact.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0 text-sunset-coral" aria-hidden="true" />
                <span>{BRAND.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0 text-sunset-coral" aria-hidden="true" />
                <a href={`mailto:${BRAND.contact.email}`} className="hover:text-warm-white">
                  {BRAND.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 shrink-0 text-sunset-coral" aria-hidden="true" />
                <span>{BRAND.contact.hours}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Demo Disclaimer */}
        <div className="pt-6 space-y-3 text-xs text-warm-sand/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p>Copyright &copy; 2026 {BRAND.name}</p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy — Demo</span>
              <span aria-hidden="true">·</span>
              <span>Terms and Conditions — Demo</span>
            </div>
          </div>
          <p className="leading-relaxed text-warm-sand/75">{BRAND.notices.globalDemo}</p>
        </div>

        {/* Mandatory Legendary One Developer Attribution */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}
