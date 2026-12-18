import React from 'react';

export default function TeamCard({ member }) {
  return (
    <article className="rounded-2xl border border-linen-grey bg-warm-white overflow-hidden shadow-card card-lift flex flex-col">
      <div className="image-zoom-container aspect-square w-full overflow-hidden bg-natural-cream">
        <img
          src={member.image}
          alt={member.alt}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <span className="inline-block w-fit rounded-lg bg-pale-sage px-2.5 py-1 text-[11px] font-semibold text-evergreen mb-2">
          Fictional Profile
        </span>
        <h3 className="font-heading text-lg font-semibold text-deep-ink">{member.name}</h3>
        <p className="text-sm font-semibold text-sunset-coral mt-0.5">{member.role}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-stone">
          {member.responsibility}
        </p>
      </div>
    </article>
  );
}
