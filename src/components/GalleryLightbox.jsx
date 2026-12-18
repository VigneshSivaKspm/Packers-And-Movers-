import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-charcoal/90 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-warm-white overflow-hidden shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-linen-grey bg-natural-cream/60">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-evergreen">
              {current.category} · Illustrative Concept ({activeIndex + 1} of {items.length})
            </p>
            <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ink">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="rounded-xl border border-linen-grey bg-warm-white p-2 text-deep-ink hover:bg-natural-cream transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-forest-charcoal/95 flex items-center justify-center max-h-[70vh] overflow-hidden">
          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[70vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-warm-white/90 p-2.5 text-deep-ink shadow-md hover:bg-warm-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-warm-white/90 p-2.5 text-deep-ink shadow-md hover:bg-warm-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-3 text-xs text-muted-stone bg-warm-white">
          {current.alt}. Illustrative relocation demonstration photograph.
        </div>
      </div>
    </div>
  );
}
