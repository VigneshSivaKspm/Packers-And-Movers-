import React from 'react';
import SectionHeading from '../components/SectionHeading';
import MovingPlanner from '../components/MovingPlanner';

export default function PlanYourMove() {
  return (
    <section id="moving-planner" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Interactive Moving Planner"
            title="Make Your Move Easier to Organise."
            description="Combine relocation type, distance category, preferred service and move scale to explore tailored demonstration concepts and practical preparation steps."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <MovingPlanner />
        </div>
      </div>
    </section>
  );
}
