import React from 'react';
import { Lock, Info } from 'lucide-react';
import { BRAND } from '../config/brand';

const DEMO_FIELDS = [
  { id: 'full-name', label: 'Full Name', placeholder: 'Sample Name (Demo Disabled)', type: 'text' },
  { id: 'contact-number', label: 'Contact Number', placeholder: '+91 XXXXX XXXXX', type: 'text' },
  { id: 'email-address', label: 'Email Address', placeholder: 'moving@example.com', type: 'email' },
  { id: 'moving-category', label: 'Moving Category', placeholder: 'Home Relocation / Office Shifting', type: 'text' },
  { id: 'pickup-area', label: 'Example Pickup Area', placeholder: 'Sample Origin Locality', type: 'text' },
  { id: 'destination-area', label: 'Example Destination Area', placeholder: 'Sample Destination City', type: 'text' },
  { id: 'property-size', label: 'Property Size', placeholder: '2 BHK / Studio / Workspace', type: 'text' },
  { id: 'preferred-date', label: 'Preferred Moving Date', placeholder: 'Illustrative Date Selection', type: 'text' },
  { id: 'packing-req', label: 'Packing Requirements', placeholder: 'Full Packing / Fragile Items Only', type: 'text' },
  { id: 'transport-req', label: 'Transportation Requirements', placeholder: 'Local / Intercity Concept', type: 'text' },
  { id: 'special-handling', label: 'Special Handling Requirements', placeholder: 'Glassware / Furniture / Vehicle', type: 'text' },
];

export default function DemoMovingEnquiry() {
  return (
    <div className="rounded-2xl border border-linen-grey bg-warm-white p-6 sm:p-8 shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-linen-grey mb-6">
        <div>
          <h3 className="font-heading text-xl font-semibold text-deep-ink">
            Demonstration Moving Enquiry Interface
          </h3>
          <p className="text-xs sm:text-sm text-muted-stone mt-1">
            Static presentation controls — fields are disabled to prevent personal data entry.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-pale-sage px-3 py-1.5 text-xs font-semibold text-evergreen">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Demo Presentation Only</span>
        </span>
      </div>

      <form onSubmit={(e) => e.preventDefault()} aria-label="Demonstration moving enquiry preview">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEMO_FIELDS.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="block text-xs font-semibold uppercase tracking-wider text-deep-ink/75 mb-1.5"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type={field.type}
                disabled
                readOnly
                placeholder={field.placeholder}
                className="w-full rounded-xl border border-linen-grey bg-natural-cream/65 px-4 py-2.5 text-sm text-muted-stone cursor-not-allowed"
              />
            </div>
          ))}

          <div className="sm:col-span-2">
            <label
              htmlFor="additional-message"
              className="block text-xs font-semibold uppercase tracking-wider text-deep-ink/75 mb-1.5"
            >
              Additional Message
            </label>
            <textarea
              id="additional-message"
              rows={3}
              disabled
              readOnly
              placeholder="Conceptual relocation notes (no personal details or addresses collected)"
              className="w-full rounded-xl border border-linen-grey bg-natural-cream/65 px-4 py-2.5 text-sm text-muted-stone cursor-not-allowed resize-none"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center justify-center rounded-xl bg-sunset-coral/65 px-6 py-3.5 text-sm font-semibold text-warm-white cursor-not-allowed"
          >
            Request Moving Quote — Demo
          </button>

          <p className="flex items-start gap-2 text-xs text-muted-stone max-w-md">
            <Info className="w-4 h-4 text-evergreen shrink-0 mt-0.5" aria-hidden="true" />
            <span>{BRAND.notices.enquiryOnly}</span>
          </p>
        </div>
      </form>
    </div>
  );
}
