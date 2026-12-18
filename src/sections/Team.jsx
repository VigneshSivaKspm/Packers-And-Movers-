import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TeamCard from '../components/TeamCard';
import { TEAM_MEMBERS } from '../data/team';
import { BRAND } from '../config/brand';

export default function Team() {
  return (
    <section id="team" className="section-spacing bg-natural-cream/60 border-y border-linen-grey">
      <div className="container-leo space-y-10">
        <div data-aos="fade-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Professional Moving Team"
            title="People Who Understand the Importance of Your Move."
            description="Meet four illustrative coordination roles representing how residential, packing and commercial relocation teams collaborate."
          />
          <p className="inline-flex items-center gap-2 rounded-xl border border-linen-grey bg-warm-white px-4 py-2.5 text-xs text-muted-stone shrink-0">
            <Info className="w-4 h-4 text-evergreen shrink-0" aria-hidden="true" />
            <span>{BRAND.notices.teamNotice}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <div key={member.id} data-aos="fade-up" data-aos-delay={idx * 70}>
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
