import React from 'react';
import { webpSrcSet } from '../photos';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}

export const GreenSwoosh: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1440 120"
    preserveAspectRatio="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0 72C240 118 520 18 780 48C1040 78 1240 20 1440 58V120H0V72Z"
      fill="currentColor"
    />
    <path
      d="M0 48C280 104 560 4 820 36C1080 68 1260 8 1440 42"
      fill="none"
      stroke="#7ac943"
      strokeWidth="10"
      strokeLinecap="round"
    />
  </svg>
);

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  children,
}) => (
  <section className="relative overflow-hidden text-white">
    <img
      src={image}
      srcSet={webpSrcSet(image)}
      sizes="(max-width: 767px) 640px, 100vw"
      alt={imageAlt}
      width={1600}
      height={900}
      fetchPriority="high"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a6b]/92 via-[#0b2a6b]/78 to-[#1646a8]/45" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-28">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7ac943]">{eyebrow}</p>
      <h1
        className="mt-3 font-display font-bold tracking-tight text-balance max-w-4xl"
        style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
      >
        {title}
      </h1>
      <p className="mt-4 max-w-3xl text-base sm:text-lg text-[#dbe6ff] leading-relaxed">{lede}</p>
      {children}
    </div>
    <GreenSwoosh className="absolute bottom-0 left-0 h-16 sm:h-20 w-full text-[#eef8e6]" />
  </section>
);
