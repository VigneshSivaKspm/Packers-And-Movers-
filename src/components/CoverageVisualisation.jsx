import React, { useState } from 'react';
import { MapPin, Route, Info } from 'lucide-react';
import { SERVICE_LOCATIONS, RELOCATION_CORRIDORS } from '../data/serviceAreas';

export default function CoverageVisualisation() {
  const [selectedCorridorId, setSelectedCorridorId] = useState(RELOCATION_CORRIDORS[0].id);

  const activeCorridor =
    RELOCATION_CORRIDORS.find((c) => c.id === selectedCorridorId) || RELOCATION_CORRIDORS[0];

  const fromCity = SERVICE_LOCATIONS.find((l) => l.id === activeCorridor.from);
  const toCity = SERVICE_LOCATIONS.find((l) => l.id === activeCorridor.to);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Illustrative Static South India Map */}
      <div className="lg:col-span-7 rounded-2xl border border-linen-grey bg-warm-white p-4 sm:p-6 shadow-soft">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-evergreen">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Illustrative South India Relocation Network</span>
          </span>
          <span className="rounded-md bg-natural-cream px-2.5 py-1 text-[11px] font-medium text-muted-stone">
            Static Graphic · Not Live Coverage
          </span>
        </div>

        <div className="relative rounded-xl bg-pale-sage/45 border border-linen-grey overflow-hidden">
          <svg
            viewBox="0 0 420 460"
            role="img"
            aria-label="Illustrative static map of South India showing sample cities including Chennai, Coimbatore, Salem, Erode, Tiruppur, Madurai, Trichy, Bengaluru, Kochi and Hyderabad"
            className="w-full h-auto max-h-[460px]"
          >
            {/* Stylized South India peninsula silhouette */}
            <path
              d="M 110 24 L 270 28 L 325 90 L 352 175 L 336 248 L 308 320 L 252 405 L 195 446 L 145 432 L 106 376 L 84 295 L 68 205 L 82 115 Z"
              fill="#F2EBE0"
              stroke="#DDDCD1"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Subtle state boundary accent lines (purely decorative schematic) */}
            <path
              d="M 85 200 Q 190 190 342 208"
              fill="none"
              stroke="#E8D8BF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path
              d="M 140 205 Q 155 315 170 436"
              fill="none"
              stroke="#E8D8BF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Subtle background corridor web */}
            {RELOCATION_CORRIDORS.map((corridor) => {
              const a = SERVICE_LOCATIONS.find((l) => l.id === corridor.from);
              const b = SERVICE_LOCATIONS.find((l) => l.id === corridor.to);
              if (!a || !b) return null;
              const isActive = corridor.id === activeCorridor.id;
              return (
                <line
                  key={corridor.id}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isActive ? '#E57D5E' : '#175D50'}
                  strokeOpacity={isActive ? 0.95 : 0.2}
                  strokeWidth={isActive ? 3 : 1.5}
                  strokeDasharray={isActive ? '6 5' : '3 4'}
                />
              );
            })}

            {/* City markers */}
            {SERVICE_LOCATIONS.map((city) => {
              const highlighted =
                city.id === fromCity?.id || city.id === toCity?.id;
              return (
                <g key={city.id}>
                  {highlighted && (
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="11"
                      fill="#E57D5E"
                      fillOpacity="0.22"
                    />
                  )}
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={highlighted ? 6 : city.featured ? 4.5 : 3.5}
                    fill={highlighted ? '#E57D5E' : '#175D50'}
                    stroke="#FCFAF6"
                    strokeWidth="2"
                  />
                  <text
                    x={city.x + (city.id === 'kochi' ? -8 : 10)}
                    y={city.y + (city.id === 'tiruppur' ? 12 : 4)}
                    textAnchor={city.id === 'kochi' ? 'end' : 'start'}
                    className="fill-deep-ink text-[11px] font-semibold select-none"
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Corridor Explorer & City Tags */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl border border-linen-grey bg-warm-white p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2 text-evergreen">
            <Route className="w-5 h-5" aria-hidden="true" />
            <h3 className="font-heading text-lg font-semibold text-deep-ink">
              Example Relocation Corridors
            </h3>
          </div>

          <div className="space-y-2">
            {RELOCATION_CORRIDORS.map((corridor) => {
              const active = corridor.id === activeCorridor.id;
              return (
                <button
                  key={corridor.id}
                  type="button"
                  onClick={() => setSelectedCorridorId(corridor.id)}
                  aria-pressed={active}
                  className={`w-full text-left rounded-xl px-4 py-3 text-sm transition-all border ${
                    active
                      ? 'bg-evergreen text-warm-white border-evergreen shadow-xs'
                      : 'bg-natural-cream/45 text-deep-ink border-linen-grey hover:bg-natural-cream'
                  }`}
                >
                  <p className="font-semibold">{corridor.label}</p>
                  <p
                    className={`mt-1 text-xs ${
                      active ? 'text-warm-sand/90' : 'text-muted-stone'
                    }`}
                  >
                    {corridor.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-linen-grey bg-natural-cream/60 p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-deep-ink">
            Sample Cities Illustrated
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICE_LOCATIONS.map((city) => (
              <span
                key={city.id}
                className="rounded-lg bg-warm-white border border-linen-grey px-3 py-1 text-xs font-medium text-deep-ink"
              >
                {city.name}
              </span>
            ))}
          </div>
          <p className="flex items-start gap-2 text-xs text-muted-stone pt-1">
            <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              All locations and relocation corridors shown are illustrative concepts only. Verified
              operating branches, delivery schedules, distances and transport durations are not
              claimed or calculated.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
