import React, { useState } from 'react';
import { Expand, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import { GALLERY_ITEMS } from '../data/gallery';
import { BRAND } from '../config/brand';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Relocation Experience Gallery"
            title="Every Move Has Its Own Story."
            description="Browse illustrative photography showcasing families, moving teams, organised cartons, wrapped furniture, office shifting, storage and welcoming new homes."
          />
          <p className="inline-flex items-center gap-2 rounded-xl border border-linen-grey bg-natural-cream/60 px-4 py-2.5 text-xs text-muted-stone shrink-0">
            <Info className="w-4 h-4 text-evergreen shrink-0" aria-hidden="true" />
            <span>{BRAND.notices.galleryNotice}</span>
          </p>
        </div>

        {/* Responsive Editorial Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_ITEMS.map((item, index) => {
            const aspectClass =
              item.aspect === 'tall'
                ? 'aspect-[4/5]'
                : item.aspect === 'wide'
                ? 'aspect-[16/10]'
                : 'aspect-[4/3]';

            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 60}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open gallery image: ${item.title}`}
                  className="group relative w-full text-left rounded-2xl border border-linen-grey bg-natural-cream overflow-hidden shadow-card hover:shadow-elevated transition-all block"
                >
                  <div className={`image-zoom-container w-full ${aspectClass} overflow-hidden`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 bg-warm-white flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-evergreen">
                        {item.category}
                      </p>
                      <p className="font-heading text-sm font-semibold text-deep-ink mt-0.5">
                        {item.title}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-natural-cream flex items-center justify-center text-deep-ink group-hover:bg-evergreen group-hover:text-warm-white transition-colors shrink-0">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
      />
    </section>
  );
}
