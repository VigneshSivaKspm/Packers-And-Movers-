import React from 'react';
import SectionHeading from '../components/SectionHeading';
import MovingTimeline from '../components/MovingTimeline';

export default function MovingProcess() {
  return (
    <section id="moving-process" className="section-spacing bg-pale-sage/45 border-y border-linen-grey">
      <div className="container-leo space-y-12">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="How the Moving Process Works"
            title="A Thoughtfully Organised Journey, from Door to Door."
            description="Follow the eight conceptual stages of a calm, structured move — from initial requirement discussions to destination unpacking. Actual timelines vary based on individual move conditions."
          />
        </div>
        <MovingTimeline />
      </div>
    </section>
  );
}
