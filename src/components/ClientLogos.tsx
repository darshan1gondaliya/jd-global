import React, { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { CLIENTS } from '../data/clients';

const Logo: React.FC<{ client: (typeof CLIENTS)[number]; className: string; hidden?: boolean }> = ({
  client,
  className,
  hidden,
}) => (
  <img
    loading="lazy"
    src={client.logo}
    alt={hidden ? '' : client.name}
    width={320}
    height={160}
    className={className}
  />
);

const Intro: React.FC<{ id: string }> = ({ id }) => (
  <div className="space-y-2 max-w-2xl">
    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Client references</p>
    <h2 id={id} className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
      Companies served by JD Electrical &amp; Trading
    </h2>
    <p className="text-sm text-slate-600 leading-relaxed">
      Our sister company in Rajkot has worked with these companies.
    </p>
  </div>
);

/** One moving row of client logos. It stops on hover, with the button, and for reduced motion. */
export const ClientStrip: React.FC<{ onViewAll: () => void }> = ({ onViewAll }) => {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0" aria-hidden={hidden || undefined}>
      {CLIENTS.map((client) => (
        <li key={client.name} className="pr-3 sm:pr-4">
          <Logo
            client={client}
            hidden={hidden}
            className="h-[72px] w-36 sm:h-20 sm:w-40 max-w-none rounded-xl border border-[#e1ecd8] bg-white p-1.5"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="client-strip-title" className="bg-white border-y border-[#e1ecd8] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <Intro id="client-strip-title" />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View all clients</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play moving client logos' : 'Pause moving client logos'}
            className="motion-reduce:hidden inline-flex items-center justify-center w-10 h-10 border border-slate-300 hover:border-slate-400 text-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <div className="client-strip mt-7 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-paused={paused}>
        <div className="flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
};

/** Every client logo at once. With the quote button the tiles fill 3 or 6 columns exactly. */
export const ClientGrid: React.FC<{ onRequestQuote: () => void }> = ({ onRequestQuote }) => (
  <section id="clients" aria-labelledby="client-grid-title" className="scroll-mt-16 md:scroll-mt-28 bg-white border-t border-[#e1ecd8] py-12 lg:py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <Intro id="client-grid-title" />
      <ul className="grid grid-cols-3 md:grid-cols-6 gap-2.5 sm:gap-4">
        {CLIENTS.map((client) => (
          <li key={client.name} className="rounded-xl border border-[#e1ecd8] bg-white p-1.5 sm:p-3 flex items-center">
            <Logo client={client} className="w-full h-auto" />
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={onRequestQuote}
            className="h-full w-full min-h-[56px] rounded-xl bg-[#0B3B78] hover:bg-[#082B5C] px-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            Discuss your plant
          </button>
        </li>
      </ul>
      <p className="text-xs text-slate-500">Company names and logos belong to their respective owners.</p>
    </div>
  </section>
);
