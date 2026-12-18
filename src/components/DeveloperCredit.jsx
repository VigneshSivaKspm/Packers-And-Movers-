import React from 'react';
import { BRAND } from '../config/brand';

export default function DeveloperCredit() {
  return (
    <div className="border-t border-white/10 pt-6 mt-8">
      <p className="text-center text-sm font-semibold tracking-wide text-warm-sand/85 whitespace-nowrap">
        <span>{BRAND.developer.prefix} </span>
        <a
          href={BRAND.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-link font-bold underline-offset-4 hover:underline"
        >
          {BRAND.developer.name}
        </a>
      </p>
    </div>
  );
}
