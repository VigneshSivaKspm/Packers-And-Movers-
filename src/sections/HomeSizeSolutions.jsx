import React from 'react';
import SectionHeading from '../components/SectionHeading';
import HomeSizeSelector from '../components/HomeSizeSelector';

export default function HomeSizeSolutions() {
  return (
    <section id="home-sizes" className="section-spacing bg-natural-cream/60 border-y border-linen-grey">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Moving Solutions by Home Size"
            title="The Right Moving Concept for Every Home."
            description="Compare illustrative household packing and coordination requirements across studio apartments, family flats and larger independent residences."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <HomeSizeSelector />
        </div>
      </div>
    </section>
  );
}
