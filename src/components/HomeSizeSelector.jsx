import React, { useState } from 'react';
import { Home, CheckCircle2, Info } from 'lucide-react';
import { HOME_SIZES } from '../data/homeSizes';

export default function HomeSizeSelector() {
  const [selectedId, setSelectedId] = useState(HOME_SIZES[2].id);
  const current = HOME_SIZES.find((item) => item.id === selectedId) || HOME_SIZES[0];

  return (
    <div className="space-y-8">
      {/* Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select residential home size"
        className="flex flex-wrap gap-2.5 sm:gap-3"
      >
        {HOME_SIZES.map((size) => {
          const active = size.id === selectedId;
          return (
            <button
              key={size.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(size.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold transition-all ${
                active
                  ? 'bg-evergreen text-warm-white shadow-soft'
                  : 'bg-warm-white text-deep-ink border border-linen-grey hover:border-evergreen/40 hover:bg-natural-cream/60'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{size.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Home Size Card */}
      <div
        key={current.id}
        role="tabpanel"
        className="panel-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-2xl border border-linen-grey bg-warm-white p-5 sm:p-8 lg:p-10 shadow-soft"
      >
        <div className="lg:col-span-6">
          <div className="image-zoom-container overflow-hidden rounded-2xl aspect-[4/3] bg-natural-cream">
            <img
              src={current.image}
              alt={current.alt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="inline-block rounded-lg bg-pale-sage px-3 py-1 text-xs font-semibold text-evergreen mb-3">
              Illustrative Home Profile
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-deep-ink">
              {current.headline}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-stone">{current.summary}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-deep-ink/75 mb-3">
              Illustrative Requirements
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {current.requirements.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 rounded-xl bg-natural-cream/55 px-3.5 py-2.5 text-sm text-deep-ink"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-linen-grey bg-natural-cream/35 p-4 text-xs sm:text-sm text-muted-stone space-y-1.5">
            <p className="font-medium text-deep-ink">{current.considerationNote}</p>
            <p className="flex items-start gap-2">
              <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Actual inventory, cargo volume, packing materials and vehicle requirements depend
                on the individual property and professional assessment. No moving prices or
                particular vehicle sizes are calculated or guaranteed.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
