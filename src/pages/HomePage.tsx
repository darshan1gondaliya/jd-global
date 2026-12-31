import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  COMPANY_INFO,
  ENGINEERING_WORKFLOW,
  PageRoute,
  PROJECTS_DATA,
  SERVICES_DATA,
} from '../data/companyData';
import { ClientStrip } from '../components/ClientLogos';
import { HybridArchitectureCompactSVG } from '../components/EnergyIllustrations';
import { GreenSwoosh } from '../components/PageHero';
import { SolarCalculator } from '../components/SolarCalculator';
import { OmReporting } from '../components/OmReporting';
import { HERO_MOBILE, PHOTOS, PROJECT_PHOTOS, SERVICE_PHOTOS, webpSrcSet } from '../photos';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
  onRequestQuote: (prefillNote?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectService,
  onRequestQuote,
}) => {
  const featuredProjects = PROJECTS_DATA.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden text-white">
        <picture>
          <source media="(max-width: 480px)" srcSet={HERO_MOBILE} />
          <img
            src={PHOTOS.hero}
            srcSet={webpSrcSet(PHOTOS.hero)}
            sizes="(max-width: 1023px) 1024px, 100vw"
            alt="Solar panels and wind turbines on a green hillside at sunrise"
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a6b]/95 via-[#0b2a6b]/72 to-[#0b2a6b]/25" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-36">
          <p className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
            Solar · Wind · Hybrid · BESS
          </p>
          <h1
            className="mt-5 font-display font-bold tracking-tight text-balance leading-[1.05] max-w-3xl"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 4.4rem)' }}
          >
            Powering a <em className="not-italic text-[#7ac943]">Greener</em> Tomorrow
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#dbe6ff] leading-relaxed">
            End-to-end renewable energy from {COMPANY_INFO.shortLocation}: design, build, own, and maintain solar, wind, hybrid, and storage plants for Indian industry.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2ea21f] to-[#7ac943] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_#2ea21f55] cursor-pointer"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center rounded-full border-2 border-white px-6 py-3 text-sm font-bold text-white cursor-pointer"
            >
              Our Services
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {['Solar EPC', 'IPP', 'O&M', 'BESS', 'Wind & Hybrid'].map((chip) => (
              <span
                key={chip}
                className="rounded-full border-l-4 border-[#2ea21f] bg-white px-4 py-1.5 text-sm font-semibold text-[#0b2a6b]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
        <GreenSwoosh className="absolute bottom-0 left-0 h-20 sm:h-24 w-full text-white" />
      </section>

      <section className="relative z-10 -mt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-white shadow-[0_18px_50px_#0b2a6b2e] border-t-[5px] border-[#2ea21f] py-6">
            <div className="px-4 text-center border-r border-[#e3ebdc]">
              <p className="text-2xl sm:text-3xl font-bold text-[#0b2a6b] font-mono tabular-nums whitespace-nowrap">150+ MW</p>
              <p className="mt-1 text-sm text-[#5b6b85]">Solar &amp; hybrid pipeline</p>
            </div>
            <div className="px-4 text-center lg:border-r border-[#e3ebdc]">
              <p className="text-3xl font-bold text-[#2ea21f] font-mono tabular-nums">99.4%</p>
              <p className="mt-1 text-sm text-[#5b6b85]">O&amp;M plant availability</p>
            </div>
            <div className="px-4 text-center border-r border-[#e3ebdc] mt-6 lg:mt-0">
              <p className="text-3xl font-bold text-[#0b2a6b] font-mono tabular-nums">25 Yrs</p>
              <p className="mt-1 text-sm text-[#5b6b85]">Bankable performance life</p>
            </div>
            <div className="px-4 text-center mt-6 lg:mt-0">
              <p className="text-3xl font-bold text-[#d97706]">{COMPANY_INFO.shortLocation}</p>
              <p className="mt-1 text-sm text-[#5b6b85]">Registered engineering HQ</p>
            </div>
          </div>
        </div>
      </section>

      <ClientStrip
        onViewAll={() => {
          onNavigate('projects');
          // Once that page is shown, continue down to the logos.
          requestAnimationFrame(() => document.getElementById('clients')?.scrollIntoView());
        }}
      />

      <section className="py-16 lg:py-24 bg-[#eef8e6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1f7a14]">
                What We Do
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b2a6b] text-balance">
                Complete renewable energy services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="-my-3 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B78] hover:text-emerald-700 transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View all engineering specifications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => {
              const photo = SERVICE_PHOTOS[service.id];
              return (
                <article
                  key={service.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_#0b2a6b14] flex flex-col"
                >
                  {photo && (
                    <img
                      loading="lazy"
                      src={photo.src}
                      srcSet={webpSrcSet(photo.src)}
                      sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                      alt={photo.alt}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <div className="space-y-4 p-6 sm:p-7 flex-1">
                    <div className="flex items-center justify-between gap-4 text-xs text-[#5b6b85] font-mono tabular-nums">
                      <span className="font-bold text-[#1f7a14]">{service.index}. {service.shortTitle}</span>
                      <span>{service.capacityRange}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#0b2a6b] tracking-tight">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>

                    {idx === 4 && (
                      <div className="pt-2">
                        <HybridArchitectureCompactSVG className="w-full max-w-md h-auto rounded-lg border border-slate-800" />
                      </div>
                    )}
                  </div>

                  <div className="mx-4 mb-4 rounded-xl border border-[#d7ebc8] bg-[#f3faee] px-4 py-3 space-y-3">
                    {idx === 0 && (
                      <div className="grid grid-cols-2 gap-2">
                        {['Site Survey & PVsyst', 'Structure & SLD', 'Tier-1 Procurement', 'CEIG Grid Sync'].map(
                          (phase) => (
                            <div
                              key={phase}
                              className="rounded-lg border border-[#d7ebc8] bg-white px-2.5 py-2 text-xs font-medium text-[#0b2a6b]"
                            >
                              {phase}
                            </div>
                          )
                        )}
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 text-xs">
                        <p className="font-semibold uppercase tracking-wide text-[#1f7a14]">{service.keyMetricLabel}</p>
                        <p className="mt-1 font-mono font-semibold text-[#0b2a6b] leading-snug">
                          {service.keyMetricValue}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="-my-3 py-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B78] hover:text-[#2ea21f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Specifications</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Solar & Hybrid Savings Estimator */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SolarCalculator onRequestQuote={(note) => onRequestQuote(note)} />
        </div>
      </section>

      {/* 4. Proof of Impact — Featured Projects + Adjacent Client Outcomes */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                O&amp;M references
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Ground-mounted plants maintained under live O&amp;M scopes
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                These references come from solar O&amp;M and inverter repair work by JD Electrical &amp; Trading, the sister company of JD Global Green Energy. Cards show the company and site location from the work records.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View all O&amp;M references</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => {
              const photo = PROJECT_PHOTOS[project.id];
              return (
              <article
                key={project.id}
                className="bg-white border border-[#e1ecd8] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_8px_28px_#0b2a6b10]"
              >
                {photo && (
                  <img
                    loading="lazy"
                    src={photo.src}
                    srcSet={webpSrcSet(photo.src)}
                    sizes="(min-width: 1024px) 400px, 100vw"
                    alt={photo.alt}
                    className="h-48 w-full object-cover"
                  />
                )}
                <div className="space-y-4 p-6 sm:p-7">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-semibold text-emerald-700">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.commissioned}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                </div>

                <div className="mx-4 mb-4 rounded-xl border border-[#d7ebc8] bg-[#f3faee] px-4 py-3 space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="min-w-0">
                      <p className="font-semibold uppercase tracking-wide text-[#1f7a14]">Installed Capacity</p>
                      <p className="mt-1 font-mono font-semibold text-[#0b2a6b] leading-snug">
                        {project.capacity}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold uppercase tracking-wide text-[#1f7a14]">Plant detail</p>
                      <p className="mt-1 font-mono font-semibold text-[#0b2a6b] leading-snug">
                        {project.annualYield}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">{project.impactOutcome}</p>
                </div>
              </article>
              );
            })}
          </div>

          <OmReporting />
        </div>
      </section>

      {/* 5. Engineering Methodology + Corporate Credibility */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Execution Discipline
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Single-point accountability from survey to synchronization
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every project executed by {COMPANY_INFO.legalName} follows a 5-stage engineering gate led from our Kothariya, Rajkot headquarters under Director {COMPANY_INFO.director.name}.
            </p>

            <div className="pt-2 space-y-3">
              {COMPANY_INFO.pillars.map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{pillar.title}</p>
                    <p className="text-xs sm:text-sm text-slate-600">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="-my-3 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B78] hover:text-emerald-700 transition-colors cursor-pointer"
              >
                <span>View Corporate Credentials &amp; Statutory Registrations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {ENGINEERING_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex items-start gap-5"
              >
                <span className="font-mono text-lg font-bold text-[#0B3B78] tabular-nums shrink-0 pt-0.5">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Conversion CTA Band */}
      <section className="relative py-16 lg:py-20 text-white overflow-hidden">
        <img
          loading="lazy"
          src={PHOTOS.band}
          srcSet={webpSrcSet(PHOTOS.band)}
          sizes="(max-width: 767px) 768px, 100vw"
          alt="Wide view of a solar project used behind the JD Global Green Energy quote banner"
          width={1600}
          height={700}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a6b]/90 to-[#1646a8]/75" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Start Your Renewable Transition
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
              Schedule a site feasibility study or request a turnkey EPC quote.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Speak directly with our engineering desk in Rajkot at{' '}
              <a
                href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                className="text-white font-mono underline underline-offset-4 hover:text-emerald-300"
              >
                {COMPANY_INFO.phones[0]}
              </a>{' '}
              or{' '}
              <a
                href={`mailto:${COMPANY_INFO.emails.general}`}
                className="text-white underline underline-offset-4 hover:text-emerald-300"
              >
                {COMPANY_INFO.emails.general}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-gradient-to-r from-[#2ea21f] to-[#7ac943] text-white text-sm font-bold cursor-pointer"
            >
              <span>Request Site Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center justify-center px-5 py-3.5 min-h-[44px] border border-slate-500 hover:border-white text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View O&amp;M references
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
