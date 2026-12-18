import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2, Sparkles, Info } from 'lucide-react';
import { PLANNER_OPTIONS, generateIllustrativePlan } from '../data/movingPlanner';

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone mb-2.5">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt === value;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              aria-pressed={active}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all ${
                active
                  ? 'bg-evergreen text-warm-white shadow-xs'
                  : 'bg-natural-cream/65 text-deep-ink hover:bg-warm-sand/60 border border-linen-grey/70'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function MovingPlanner() {
  const [relocationType, setRelocationType] = useState(PLANNER_OPTIONS.relocationTypes[0]);
  const [distance, setDistance] = useState(PLANNER_OPTIONS.distances[0]);
  const [preferredService, setPreferredService] = useState(
    PLANNER_OPTIONS.preferredServices[2]
  );
  const [moveScale, setMoveScale] = useState(PLANNER_OPTIONS.moveScales[1]);

  const plan = generateIllustrativePlan({
    relocationType,
    distance,
    preferredService,
    moveScale,
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Controls */}
      <div className="lg:col-span-7 rounded-2xl border border-linen-grey bg-warm-white p-5 sm:p-8 shadow-soft space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-linen-grey">
          <SlidersHorizontal className="w-5 h-5 text-evergreen" aria-hidden="true" />
          <h3 className="font-heading text-lg font-semibold text-deep-ink">
            Configure Illustrative Move Preferences
          </h3>
        </div>

        <OptionGroup
          label="Relocation Type"
          options={PLANNER_OPTIONS.relocationTypes}
          value={relocationType}
          onChange={setRelocationType}
        />

        <OptionGroup
          label="Moving Distance Category"
          options={PLANNER_OPTIONS.distances}
          value={distance}
          onChange={setDistance}
        />

        <OptionGroup
          label="Preferred Service"
          options={PLANNER_OPTIONS.preferredServices}
          value={preferredService}
          onChange={setPreferredService}
        />

        <OptionGroup
          label="Example Moving Requirement"
          options={PLANNER_OPTIONS.moveScales}
          value={moveScale}
          onChange={setMoveScale}
        />
      </div>

      {/* Output */}
      <div
        key={`${relocationType}-${distance}-${preferredService}-${moveScale}`}
        className="panel-reveal lg:col-span-5 rounded-2xl bg-forest-charcoal text-warm-white p-6 sm:p-8 shadow-elevated space-y-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-evergreen px-3 py-1 text-xs font-semibold text-warm-white">
            <Sparkles className="w-3.5 h-3.5 text-soft-gold" aria-hidden="true" />
            <span>Illustrative Suggestion</span>
          </span>
          <span className="text-xs text-warm-sand/75">Frontend Demo</span>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-semibold leading-snug text-warm-white">
          {plan.conceptTitle}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {plan.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-warm-sand"
            >
              {badge}
            </span>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-warm-sand/85">{plan.summary}</p>

        <div className="pt-3 border-t border-white/10">
          <p className="text-xs font-semibold uppercase tracking-wider text-soft-gold mb-3">
            Example Preparation Considerations
          </p>
          <ul className="space-y-2.5">
            {plan.preparationSteps.map((step) => (
              <li key={step} className="flex items-start gap-2.5 text-sm text-warm-white/90">
                <CheckCircle2
                  className="w-4 h-4 text-sunset-coral shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-warm-sand/80">
          <Info className="w-4 h-4 text-soft-gold shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Illustrative suggestions only — not actual relocation quotations or confirmed service
            availability.
          </span>
        </div>
      </div>
    </div>
  );
}
