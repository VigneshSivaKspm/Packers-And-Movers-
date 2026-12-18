import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faq" className="section-spacing bg-warm-white">
      <div className="container-leo">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div data-aos="fade-up" className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clear Answers About This Relocation Showcase."
              description="Explore common questions regarding service categories, packing concepts, vehicle relocation, storage and demonstration scope."
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-8">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
