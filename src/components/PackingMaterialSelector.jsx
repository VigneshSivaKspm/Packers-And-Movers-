import React, { useState } from 'react';
import { PackageCheck, CheckCircle2, Info } from 'lucide-react';
import { PACKING_MATERIALS } from '../data/packingMaterials';

export default function PackingMaterialSelector() {
  const [selectedId, setSelectedId] = useState(PACKING_MATERIALS[0].id);
  const activeMaterial =
    PACKING_MATERIALS.find((item) => item.id === selectedId) || PACKING_MATERIALS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Overhead arrangement + swatch grid */}
      <div className="lg:col-span-6 space-y-6">
        <div className="image-zoom-container overflow-hidden rounded-2xl border border-linen-grey shadow-soft aspect-[16/10] bg-natural-cream">
          <img
            src="/images/packing-materials.webp"
            alt="Overhead arrangement of corrugated cartons, kraft wrapping paper, bubble cushioning, dividers and box labels"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone mb-3">
            Select a Packing Material Category
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {PACKING_MATERIALS.map((mat) => {
              const selected = mat.id === selectedId;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setSelectedId(mat.id)}
                  aria-pressed={selected}
                  className={`rounded-xl border p-3 text-left transition-all flex flex-col gap-2 ${
                    selected
                      ? 'border-evergreen bg-pale-sage/75 shadow-xs'
                      : 'border-linen-grey bg-warm-white hover:bg-natural-cream/60'
                  }`}
                >
                  <span
                    className="w-6 h-6 rounded-md border border-black/10 shrink-0"
                    style={{ backgroundColor: mat.swatchColor }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-deep-ink leading-snug">
                    {mat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected material detail panel */}
      <div
        key={activeMaterial.id}
        className="panel-reveal lg:col-span-6 rounded-2xl border border-linen-grey bg-warm-white p-6 sm:p-8 lg:p-10 shadow-soft space-y-6"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-lg bg-natural-cream px-3 py-1.5 text-xs font-semibold text-evergreen">
            <PackageCheck className="w-4 h-4" aria-hidden="true" />
            <span>{activeMaterial.tag}</span>
          </div>
          <span
            className="w-8 h-8 rounded-lg border border-linen-grey"
            style={{ backgroundColor: activeMaterial.swatchColor }}
            aria-hidden="true"
          />
        </div>

        <div>
          <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-deep-ink">
            {activeMaterial.name}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted-stone">
            {activeMaterial.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-deep-ink/80 mb-3">
            Illustrative Use Cases
          </p>
          <ul className="space-y-2.5">
            {activeMaterial.useCases.map((useCase) => (
              <li
                key={useCase}
                className="flex items-start gap-2.5 rounded-xl bg-natural-cream/55 px-4 py-3 text-sm text-deep-ink"
              >
                <CheckCircle2
                  className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-linen-grey bg-pale-sage/45 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-deep-ink/85">
          <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-medium">{activeMaterial.consideration}</p>
            <p className="text-muted-stone text-xs">
              Actual packaging requirements depend on the item&apos;s characteristics and suitable
              professional assessment. Universal methods are not recommended for valuable,
              hazardous or unusually fragile items.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
