import React from 'react';
import SectionHeading from '../components/SectionHeading';
import CoverageVisualisation from '../components/CoverageVisualisation';

export default function ServiceAreas() {
  return (
    <section
      id="service-areas"
      className="section-spacing bg-natural-cream/65 border-y border-linen-grey"
    >
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Service Areas & Moving Coverage"
            title="Connecting Homes Across Cities."
            description="Explore an illustrative South India relocation network featuring sample city destinations and conceptual intercity corridors."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <CoverageVisualisation />
        </div>
      </div>
    </section>
  );
}
