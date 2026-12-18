import React from 'react';
import SectionHeading from '../components/SectionHeading';
import MoveTypeSelector from '../components/MoveTypeSelector';

export default function QuickMoveSelector() {
  return (
    <section
      id="quick-selector"
      className="bg-natural-cream/65 border-y border-linen-grey py-14 sm:py-20"
    >
      <div className="container-leo space-y-8">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Moving Discovery"
            title="Tell Us What Kind of Move You Are Planning."
            description="Select your relocation category, journey type and property size to preview matching demonstration service concepts."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <MoveTypeSelector />
        </div>
      </div>
    </section>
  );
}
