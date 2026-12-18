import React, { useState, useEffect } from 'react';
import { Mail, Menu, ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState(BRAND.logoLocal);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogoError = () => {
    if (logoSrc !== BRAND.logoFallback) {
      setLogoSrc(BRAND.logoFallback);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-warm-white/95 backdrop-blur-sm border-b border-linen-grey transition-all duration-300 ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        {/* Utility Bar */}
        <div
          className={`bg-natural-cream/80 border-b border-linen-grey/80 transition-all duration-300 overflow-hidden ${
            scrolled ? 'max-h-0 py-0 opacity-0 border-b-0' : 'max-h-16 py-2 opacity-100'
          }`}
        >
          <div className="container-leo flex flex-wrap items-center justify-between gap-2 text-xs text-deep-ink/85">
            <div className="flex items-center gap-3">
              <span className="font-medium">{BRAND.utilityLabel}</span>
              <span className="hidden sm:inline text-linen-grey" aria-hidden="true">
                |
              </span>
              <span className="hidden sm:inline text-muted-stone">{BRAND.enquiryLabel}</span>
            </div>
            <a
              href={`mailto:${BRAND.contact.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-evergreen hover:text-evergreen-dark transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{BRAND.contact.email}</span>
            </a>
          </div>
        </div>

        {/* Main Navigation */}
        <div
          className={`container-leo flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'py-2.5' : 'py-3.5 md:py-4'
          }`}
        >
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:rounded-lg"
            aria-label={`${BRAND.name} home`}
          >
            <img
              src={logoSrc}
              onError={handleLogoError}
              alt="LEO Packers & Movers official logo"
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
              }`}
            />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-sm sm:text-base lg:text-[1.0625rem] leading-tight text-deep-ink tracking-tight">
                {BRAND.name}
              </span>
              <span className="hidden sm:block text-[11px] text-muted-stone font-medium">
                {BRAND.tagline}
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-deep-ink/85 hover:text-evergreen transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 rounded-xl bg-evergreen px-4 lg:px-5 py-2.5 text-sm font-semibold text-warm-white hover:bg-evergreen-dark btn-transition shadow-sm whitespace-nowrap"
            >
              <span>Get a Moving Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden inline-flex items-center justify-center rounded-xl border border-linen-grey bg-warm-white p-2.5 text-deep-ink hover:bg-natural-cream transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        logoSrc={logoSrc}
        onLogoError={handleLogoError}
      />
    </>
  );
}
