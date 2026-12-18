import React from 'react';
import { Home, ArrowRight } from 'lucide-react';
import { MOVING_STAGES } from '../data/movingStages';

export default function MovingTimeline() {
  return (
    <div className="space-y-10">
      {/* Route Header Illustration connecting two homes */}
      <div className="rounded-2xl border border-linen-grey bg-warm-white px-5 py-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-pale-sage flex items-center justify-center text-evergreen shrink-0">
            <Home className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
              Origin Residence
            </p>
            <p className="font-heading text-sm font-semibold text-deep-ink">
              Assessment &amp; Room-Wise Packing
            </p>
          </div>
        </div>

        <div className="hidden md:flex flex-1 items-center px-4" aria-hidden="true">
          <svg viewBox="0 0 360 32" className="w-full h-8 overflow-visible">
            <path
              d="M 8 16 Q 90 2, 180 16 T 352 16"
              fill="none"
              stroke="#175D50"
              strokeWidth="2.2"
              className="route-dash-animate"
            />
            <circle cx="8" cy="16" r="5" fill="#175D50" />
            <circle cx="180" cy="16" r="4" fill="#F0C66C" />
            <circle cx="352" cy="16" r="5" fill="#E57D5E" />
          </svg>
        </div>

        <div className="flex sm:hidden items-center text-evergreen" aria-hidden="true">
          <ArrowRight className="w-5 h-5 rotate-90" />
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-sunset-coral/15 flex items-center justify-center text-sunset-coral shrink-0">
            <Home className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-stone">
              Destination Home
            </p>
            <p className="font-heading text-sm font-semibold text-deep-ink">
              Organised Unloading &amp; Settling In
            </p>
          </div>
        </div>
      </div>

      {/* 8 Sequential Stages: vertical journey on mobile, editorial grid on desktop */}
      <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOVING_STAGES.map((stage, idx) => (
          <li
            key={stage.step}
            data-aos="fade-up"
            data-aos-delay={Math.min(idx * 70, 280)}
            className="group rounded-2xl border border-linen-grey bg-warm-white overflow-hidden shadow-card card-lift flex flex-col"
          >
            <div className="relative image-zoom-container aspect-[4/3] overflow-hidden bg-natural-cream">
              <img
                src={stage.image}
                alt={stage.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center rounded-lg bg-forest-charcoal/90 px-2.5 py-1 text-xs font-bold tracking-wider text-soft-gold">
                STAGE {stage.step}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-ink">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-stone">{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
