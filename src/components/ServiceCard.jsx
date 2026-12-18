import React from 'react';
import { Check } from 'lucide-react';

export default function ServiceCard({ service, variant = 'core' }) {
  return (
    <article
      id={`service-${service.id}`}
      className={`group rounded-2xl border border-linen-grey bg-warm-white overflow-hidden card-lift flex flex-col ${
        variant === 'compact' ? 'shadow-card' : 'shadow-soft'
      }`}
    >
      <div className="image-zoom-container aspect-[16/10] w-full overflow-hidden bg-natural-cream">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-evergreen mb-2">
            {service.category}
          </p>
          <h3 className="font-heading text-lg sm:text-xl font-semibold text-deep-ink leading-snug">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-stone">
            {service.description}
          </p>

          <ul className="mt-4 space-y-1.5">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-deep-ink/85">
                <Check className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {service.note && (
          <p className="mt-4 pt-3 border-t border-linen-grey text-xs text-muted-stone italic">
            {service.note}
          </p>
        )}
      </div>
    </article>
  );
}
