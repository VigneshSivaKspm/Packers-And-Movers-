import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-linen-grey rounded-2xl border border-linen-grey bg-warm-white shadow-soft overflow-hidden">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `${faq.id}-panel`;
        const buttonId = `${faq.id}-button`;

        return (
          <div key={faq.id} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-natural-cream/40 transition-colors"
              >
                <span className="font-heading text-sm sm:text-base font-semibold text-deep-ink">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-evergreen shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 sm:px-7 pb-5 text-sm sm:text-base leading-relaxed text-muted-stone"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
