'use client';

export default function BrandLogo({ dark = false }) {
  return (
    <span className={dark ? 'brand footer-brand' : 'brand'}>
      <span className="brand-mark" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 36 36" fill="none">
          {/* Architectural stepped gable / penthouse roofline */}
          <path
            d="M5 14.5L18 5.5L31 14.5"
            stroke="#DFC48E"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V29.5M26.5 14.5V29.5"
            stroke="#C3A46A"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Bespoke Brothers 'B' Architectural Monogram */}
          <path
            d="M14 14.5H19.8C22 14.5 23.4 15.7 23.4 17.5C23.4 19 22.3 20 20.8 20.4C22.6 20.8 23.9 22 23.9 24C23.9 26.2 22.2 27.6 19.7 27.6H14V14.5Z"
            stroke="#F5ECD7"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M14.2 20.5H20.6"
            stroke="#DFC48E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Baseline Plinth */}
          <path
            d="M7 29.8H29"
            stroke="#C3A46A"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="brand-wordmark">
        <b>Brothers</b>
        <small>CONSTRUCTION &amp; INTERIORS</small>
      </span>
    </span>
  );
}
