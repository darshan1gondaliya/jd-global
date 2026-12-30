import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ENGINEERING_WORKFLOW, SERVICES_DATA } from '../data/companyData';
import { HybridArchitectureCompactSVG, HybridArchitectureDiagramSVG } from '../components/EnergyIllustrations';
import { PageHero } from '../components/PageHero';
import { PHOTOS } from '../photos';
import { OmReporting } from '../components/OmReporting';

interface ServicesPageProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  onRequestQuote: (prefillNote?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  selectedServiceId,
  onSelectService,
  onRequestQuote,
}) => {
  const activeService =
    SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  return (
    <div className="bg-[#eef8e6] min-h-screen">
      <PageHero
        eyebrow="Engineering & Asset Capabilities"
        title="End-to-end renewable power verticals"
        lede="JD Global Green Energy Private Limited delivers utility-scale and commercial-industrial execution across Solar EPC, IPP Power Generation, O&M, BESS Storage, and Wind & Hybrid projects."
        image={PHOTOS.solarFarm}
        imageAlt="Utility-scale solar farm engineered by JD Global Green Energy in Gujarat"
      />
      <section className="bg-white border-b border-[#e1ecd8] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">

          {/* Interactive Service Switcher */}
          <div className="pt-4">
            <div
              role="tablist"
              aria-label="Service Verticals"
              className="inline-flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl"
            >
              {SERVICES_DATA.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectService(service.id)}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                      isActive
                        ? 'bg-[#0B3B78] text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                    }`}
                  >
                    {service.index}. {service.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Active Vertical Deep Dive */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-slate-200">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-mono font-semibold text-emerald-700 tabular-nums">
                  Vertical {activeService.index} · {activeService.compliance}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {activeService.title}
                </h2>
                <p className="text-base text-slate-700 font-medium">{activeService.subtitle}</p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  {activeService.summary}
                </p>
              </div>

              <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                <div>
                  <p className="text-xs text-slate-500">Typical Capacity Range</p>
                  <p className="text-base font-bold font-mono text-slate-900 tabular-nums">
                    {activeService.capacityRange}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Execution / SLA Window</p>
                  <p className="text-base font-bold font-mono text-slate-900 tabular-nums">
                    {activeService.typicalTimeline}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">{activeService.keyMetricLabel}</p>
                  <p className="text-base font-bold font-mono text-emerald-700 tabular-nums">
                    {activeService.keyMetricValue}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(`Service Inquiry: ${activeService.title} (${activeService.capacityRange})`)
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request {activeService.shortTitle} Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Engineering Deliverables</h3>
                <ul className="space-y-3">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-slate-900">Target Industrial Applications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.applications.map((app) => (
                    <div
                      key={app}
                      className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-800"
                    >
                      {app}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {activeService.id === 'om' ? <OmReporting /> : null}

            {activeService.id === 'wind-hybrid' || activeService.id === 'bess' ? (
              <div className="pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  System Integration Topology
                </p>
                <HybridArchitectureCompactSVG className="sm:hidden w-full h-auto rounded-xl border border-slate-800" />
                <HybridArchitectureDiagramSVG className="max-sm:hidden w-full h-auto rounded-xl border border-slate-800" />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Complete 5-Vertical Comparison Matrix */}
      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              All Services at a Glance
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Select any vertical above or inspect technical execution benchmarks below.
            </p>
          </div>

          {/* Below md each row becomes a labelled card, so nothing is cut off at the side. */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="max-md:block w-full text-left border-collapse md:min-w-[720px]">
              <thead className="max-md:hidden">
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <th className="py-4 px-5">Vertical</th>
                  <th className="py-4 px-5">Capacity Range</th>
                  <th className="py-4 px-5">Timeline / SLA</th>
                  <th className="py-4 px-5">Primary Benchmark</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="max-md:block divide-y divide-slate-200 text-sm">
                {SERVICES_DATA.map((service) => (
                  <tr key={service.id} className="max-md:block max-md:p-5 hover:bg-slate-50/70 transition-colors">
                    <td className="max-md:block max-md:px-0 max-md:pt-0 max-md:pb-2 max-md:text-base py-4 px-5 font-semibold text-slate-900">
                      {service.index}. {service.title}
                    </td>
                    <td className="max-md:flex max-md:justify-between max-md:gap-4 max-md:text-right max-md:px-0 max-md:py-1 py-4 px-5 font-mono text-slate-700 tabular-nums">
                      <span className="md:hidden shrink-0 font-sans font-normal text-slate-500">Capacity</span>
                      {service.capacityRange}
                    </td>
                    <td className="max-md:flex max-md:justify-between max-md:gap-4 max-md:text-right max-md:px-0 max-md:py-1 py-4 px-5 font-mono text-slate-700 tabular-nums">
                      <span className="md:hidden shrink-0 font-sans font-normal text-slate-500">Timeline</span>
                      {service.typicalTimeline}
                    </td>
                    <td className="max-md:flex max-md:justify-between max-md:gap-4 max-md:text-right max-md:px-0 max-md:py-1 py-4 px-5 font-mono font-semibold text-emerald-700 tabular-nums">
                      <span className="md:hidden shrink-0 font-sans font-normal text-slate-500">Benchmark</span>
                      {service.keyMetricValue}
                    </td>
                    <td className="max-md:block max-md:px-0 max-md:pt-3 max-md:pb-0 py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectService(service.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="max-md:w-full max-md:min-h-[44px] max-md:rounded-lg max-md:border max-md:border-slate-300 md:-my-3 md:py-3 text-sm font-semibold text-[#0B3B78] hover:text-emerald-700 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 5-Stage Delivery Process */}
          <div className="pt-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              5-Stage EPC Execution Methodology
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {ENGINEERING_WORKFLOW.map((step) => (
                <div
                  key={step.step}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <span className="font-mono text-base font-bold text-[#0B3B78] tabular-nums">
                    Stage {step.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
