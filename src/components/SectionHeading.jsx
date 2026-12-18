import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';
  const eyebrowColor = dark ? 'text-soft-gold' : 'text-evergreen';
  const titleColor = dark ? 'text-warm-white' : 'text-deep-ink';
  const descColor = dark ? 'text-warm-sand/85' : 'text-muted-stone';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] mb-3 ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.18] tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
