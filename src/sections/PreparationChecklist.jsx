import React from 'react';
import SectionHeading from '../components/SectionHeading';
import MovingChecklist from '../components/MovingChecklist';

export default function PreparationChecklist() {
  return (
    <section
      id="moving-guide"
      className="section-spacing bg-pale-sage/45 border-y border-linen-grey"
    >
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Moving Checklist"
            title="A Little Preparation Makes a Big Difference."
            description="Use this practical session checklist to track key steps before moving, on moving day and after arrival. Checklist selections stay locally in your browser session only."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <MovingChecklist />
        </div>
      </div>
    </section>
  );
}
