import React, { useEffect } from 'react';
import { X, ArrowRight, Mail } from 'lucide-react';
import { BRAND } from '../config/brand';

export default function MobileMenu({ isOpen, onClose, logoSrc, onLogoError }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 xl:hidden"
    >
      <div
        className="fixed inset-0 bg-forest-charcoal/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-warm-white shadow-elevated flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between gap-3 pb-5 border-b border-linen-grey">
            <div className="flex items-center gap-2.5">
              <img
                src={logoSrc}
                onError={onLogoError}
                alt="LEO Packers & Movers official logo"
                className="h-9 w-auto object-contain"
              />
              <span className="font-heading font-bold text-sm text-deep-ink">
                {BRAND.name}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-linen-grey p-2 text-deep-ink hover:bg-natural-cream transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile menu links" className="mt-6 flex flex-col gap-1">
            {BRAND.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="rounded-xl px-3.5 py-3 text-base font-medium text-deep-ink hover:bg-natural-cream hover:text-evergreen transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-linen-grey space-y-4">
          <div className="text-xs text-muted-stone space-y-1">
            <p className="font-semibold text-deep-ink">{BRAND.utilityLabel}</p>
            <a
              href={`mailto:${BRAND.contact.email}`}
              className="inline-flex items-center gap-1.5 text-evergreen font-medium"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BRAND.contact.email}</span>
            </a>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sunset-coral px-5 py-3.5 text-sm font-semibold text-warm-white hover:bg-sunset-coral-dark btn-transition"
          >
            <span>Get a Moving Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
