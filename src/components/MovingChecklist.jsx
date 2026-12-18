import React, { useState } from 'react';
import { RotateCcw, CheckSquare, Square } from 'lucide-react';
import { CHECKLIST_GROUPS } from '../data/checklist';

export default function MovingChecklist() {
  const [checkedIds, setCheckedIds] = useState({});

  const totalItems = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / totalItems) * 100);

  const toggleItem = (id) => {
    setCheckedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetAll = () => setCheckedIds({});

  return (
    <div className="space-y-8">
      {/* Progress Bar & Reset */}
      <div className="rounded-2xl border border-linen-grey bg-warm-white p-5 sm:p-6 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-heading font-semibold text-deep-ink">
              Personal Preparation Progress (Session Only)
            </span>
            <span className="font-semibold text-evergreen">
              {completedCount} of {totalItems} items ({progressPercent}%)
            </span>
          </div>
          <div
            className="h-2.5 w-full rounded-full bg-natural-cream overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Moving preparation checklist progress"
          >
            <div
              className="h-full rounded-full bg-evergreen transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={resetAll}
          disabled={completedCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-linen-grey bg-natural-cream/60 px-4 py-2.5 text-sm font-semibold text-deep-ink hover:bg-warm-sand/60 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Checklist</span>
        </button>
      </div>

      {/* Three Checklist Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CHECKLIST_GROUPS.map((group) => {
          const groupCompleted = group.items.filter((i) => checkedIds[i.id]).length;
          return (
            <div
              key={group.id}
              className="rounded-2xl border border-linen-grey bg-warm-white p-6 shadow-card flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 pb-4 border-b border-linen-grey">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-deep-ink">
                    {group.title}
                  </h3>
                  <p className="text-xs text-muted-stone mt-1">{group.subtitle}</p>
                </div>
                <span className="rounded-lg bg-pale-sage px-2.5 py-1 text-xs font-semibold text-evergreen shrink-0">
                  {groupCompleted}/{group.items.length}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 flex-1">
                {group.items.map((item) => {
                  const checked = Boolean(checkedIds[item.id]);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleItem(item.id)}
                        className={`w-full text-left flex items-start gap-3 rounded-xl p-3 text-sm transition-colors ${
                          checked
                            ? 'bg-pale-sage/55 text-muted-stone'
                            : 'bg-natural-cream/40 hover:bg-natural-cream text-deep-ink'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare
                            className="w-4.5 h-4.5 text-evergreen shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="w-4.5 h-4.5 text-muted-stone shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span className={checked ? 'line-through' : ''}>{item.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
