import React, { useState } from 'react';
import { Compass, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  MOVE_CATEGORIES,
  MOVE_TYPES,
  PROPERTY_SIZES,
  matchDiscoveryServices,
} from '../data/services';
import { BRAND } from '../config/brand';

export default function MoveTypeSelector() {
  const [category, setCategory] = useState(MOVE_CATEGORIES[0]);
  const [moveType, setMoveType] = useState(MOVE_TYPES[0]);
  const [propertySize, setPropertySize] = useState(PROPERTY_SIZES[2]);
  const [explored, setExplored] = useState(false);

  const matchedServices = matchDiscoveryServices(category, moveType, propertySize);

  return (
    <div className="bg-warm-white rounded-2xl border border-linen-grey shadow-soft p-5 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
        <div className="lg:col-span-3">
          <label
            htmlFor="selector-category"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-stone mb-2"
          >
            Move Category
          </label>
          <select
            id="selector-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setExplored(true);
            }}
            className="w-full rounded-xl border border-linen-grey bg-natural-cream/55 px-4 py-3 text-sm font-medium text-deep-ink focus:border-evergreen focus:bg-warm-white transition-colors"
          >
            {MOVE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="selector-type"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-stone mb-2"
          >
            Move Type
          </label>
          <select
            id="selector-type"
            value={moveType}
            onChange={(e) => {
              setMoveType(e.target.value);
              setExplored(true);
            }}
            className="w-full rounded-xl border border-linen-grey bg-natural-cream/55 px-4 py-3 text-sm font-medium text-deep-ink focus:border-evergreen focus:bg-warm-white transition-colors"
          >
            {MOVE_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="selector-size"
            className="block text-xs font-semibold uppercase tracking-wider text-muted-stone mb-2"
          >
            Property Size
          </label>
          <select
            id="selector-size"
            value={propertySize}
            onChange={(e) => {
              setPropertySize(e.target.value);
              setExplored(true);
            }}
            className="w-full rounded-xl border border-linen-grey bg-natural-cream/55 px-4 py-3 text-sm font-medium text-deep-ink focus:border-evergreen focus:bg-warm-white transition-colors"
          >
            {PROPERTY_SIZES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <button
            type="button"
            onClick={() => setExplored(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sunset-coral px-5 py-3.5 text-sm font-semibold text-warm-white hover:bg-sunset-coral-dark btn-transition shadow-sm"
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Explore Moving Solutions</span>
          </button>
        </div>
      </div>

      {/* Results preview */}
      <div className="mt-8 pt-6 border-t border-linen-grey">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <p className="text-sm font-semibold text-deep-ink">
            {explored
              ? `Matching Demonstration Concepts for ${category} · ${moveType} · ${propertySize}`
              : `Suggested Demonstration Concepts (${category} · ${moveType} · ${propertySize})`}
          </p>
          <a
            href="#services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-evergreen hover:underline"
          >
            <span>View Full Service Portfolio</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {matchedServices.map((svc) => (
            <div
              key={svc.id}
              className="rounded-xl border border-linen-grey bg-natural-cream/40 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-evergreen mb-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-heading text-sm font-semibold text-deep-ink">
                    {svc.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-stone">{svc.shortSummary}</p>
              </div>
              <a
                href={`#service-${svc.id}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-evergreen hover:text-evergreen-dark"
              >
                <span>See concept details</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-muted-stone">
          <Info className="w-3.5 h-3.5 text-evergreen shrink-0" aria-hidden="true" />
          <span>{BRAND.notices.discoveryOnly}</span>
        </p>
      </div>
    </div>
  );
}
