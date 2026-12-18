import React from 'react';
import SectionHeading from '../components/SectionHeading';
import PackingMaterialSelector from '../components/PackingMaterialSelector';

export default function PackingMaterials() {
  return (
    <section id="packing-materials" className="section-spacing bg-warm-white">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up">
          <SectionHeading
            eyebrow="Professional Packing Material Showcase"
            title="Care Begins Before the Move."
            description="Explore eight illustrative packing material categories designed to match different household and office belongings."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="80">
          <PackingMaterialSelector />
        </div>
      </div>
    </section>
  );
}
