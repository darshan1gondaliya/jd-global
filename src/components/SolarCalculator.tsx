import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

type ProjectPreset = 'rooftop' | 'ground' | 'hybrid' | 'bess';

interface PresetConfig {
  label: string;
  kwhPerKwPerYear: number;
  capexPerKwInr: number;
  defaultKw: number;
  minKw: number;
  maxKw: number;
  stepKw: number;
  note: string;
}

const PRESETS: Record<ProjectPreset, PresetConfig> = {
  rooftop: {
    label: 'C&I Rooftop Solar',
    kwhPerKwPerYear: 1520,
    capexPerKwInr: 36500,
    defaultKw: 500,
    minKw: 50,
    maxKw: 5000,
    stepKw: 50,
    note: 'Industrial shed or RCC rooftop captive array with net/gross metering.',
  },
  ground: {
    label: 'Ground-Mount EPC',
    kwhPerKwPerYear: 1750,
    capexPerKwInr: 39000,
    defaultKw: 2000,
    minKw: 500,
    maxKw: 20000,
    stepKw: 250,
    note: 'Bifacial TOPCon ground-mount plant with 33kV/66kV grid evacuation.',
  },
  hybrid: {
    label: 'Wind-Solar Hybrid',
    kwhPerKwPerYear: 2680,
    capexPerKwInr: 54000,
    defaultKw: 5000,
    minKw: 1000,
    maxKw: 25000,
    stepKw: 500,
    note: 'Blended solar + wind feeder maximizing nocturnal and daytime PLF.',
  },
  bess: {
    label: 'Solar + BESS Storage',
    kwhPerKwPerYear: 1680,
    capexPerKwInr: 58000,
    defaultKw: 1000,
    minKw: 250,
    maxKw: 10000,
    stepKw: 250,
    note: 'PV plant paired with LFP storage for peak tariff arbitrage & backup.',
  },
};

interface SolarCalculatorProps {
  onRequestQuote: (prefillNote: string) => void;
}

export const SolarCalculator: React.FC<SolarCalculatorProps> = ({ onRequestQuote }) => {
  const [presetKey, setPresetKey] = useState<ProjectPreset>('rooftop');
  const [capacityKw, setCapacityKw] = useState<number>(PRESETS.rooftop.defaultKw);
  const [tariffInr, setTariffInr] = useState<number>(8.5);

  const preset = PRESETS[presetKey];

  const handlePresetChange = (nextKey: ProjectPreset) => {
    setPresetKey(nextKey);
    setCapacityKw(PRESETS[nextKey].defaultKw);
  };

  const results = useMemo(() => {
    const annualKwh = capacityKw * preset.kwhPerKwPerYear;
    const annualMwh = annualKwh / 1000;
    const annualSavingsInr = annualKwh * tariffInr;
    const estimatedCapexInr = capacityKw * preset.capexPerKwInr;
    const paybackYears = annualSavingsInr > 0 ? estimatedCapexInr / annualSavingsInr : 0;
    const co2TonnesPerYear = annualMwh * 0.82;

    // 10-year cumulative net yield bars (accounting for 0.5% annual panel degradation)
    const tenYearBars = Array.from({ length: 10 }, (_, i) => {
      const yr = i + 1;
      const factor = Math.pow(0.995, i);
      const cumulativeCr = (annualSavingsInr * factor * yr) / 1e7;
      return { year: `Y${yr}`, valueCr: cumulativeCr };
    });

    return {
      annualMwh,
      annualSavingsLakhs: annualSavingsInr / 1e5,
      annualSavingsCr: annualSavingsInr / 1e7,
      estimatedCapexCr: estimatedCapexInr / 1e7,
      paybackYears,
      co2TonnesPerYear,
      tenYearBars,
    };
  }, [capacityKw, preset, tariffInr]);

  const maxBar = results.tenYearBars[results.tenYearBars.length - 1]?.valueCr || 1;

  const formatCapacity = (kw: number) => {
    if (kw >= 1000) {
      return `${(kw / 1000).toFixed(2).replace(/\.00$/, '')} MW`;
    }
    return `${kw.toLocaleString('en-IN')} kW`;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Yield &amp; Financial Estimator
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Estimate generation yield and industrial tariff savings
          </h3>
          <p className="text-sm sm:text-base text-slate-600">
            Configure your project architecture, plant capacity, and current DISCOM tariff to project output based on Gujarat irradiation benchmarks.
          </p>
        </div>

        {/* Interactive Segmented Control */}
        <div
          role="tablist"
          aria-label="Project Type"
          className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
        >
          {(Object.keys(PRESETS) as ProjectPreset[]).map((key) => {
            const active = presetKey === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handlePresetChange(key)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {PRESETS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label htmlFor="capacity-slider" className="text-sm font-semibold text-slate-800">
                Planned Plant Capacity
              </label>
              <span className="font-mono text-base font-semibold text-[#0B3B78] tabular-nums">
                {formatCapacity(capacityKw)}
              </span>
            </div>
            <input
              id="capacity-slider"
              type="range"
              min={preset.minKw}
              max={preset.maxKw}
              step={preset.stepKw}
              value={capacityKw}
              onChange={(e) => setCapacityKw(Number(e.target.value))}
              className="w-full accent-[#0B3B78] h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums mt-1.5">
              <span>{formatCapacity(preset.minKw)}</span>
              <span>{formatCapacity(preset.maxKw)}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label htmlFor="tariff-slider" className="text-sm font-semibold text-slate-800">
                Current Grid Electricity Tariff
              </label>
              <span className="font-mono text-base font-semibold text-emerald-700 tabular-nums">
                ₹{tariffInr.toFixed(2)} / kWh
              </span>
            </div>
            <input
              id="tariff-slider"
              type="range"
              min={5.5}
              max={13.0}
              step={0.25}
              value={tariffInr}
              onChange={(e) => setTariffInr(Number(e.target.value))}
              className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums mt-1.5">
              <span>₹5.50 / kWh</span>
              <span>₹13.00 / kWh</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 space-y-2">
            <p className="font-semibold text-slate-900">{preset.label}</p>
            <p>{preset.note}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              onRequestQuote(
                `Estimated Requirement: ${formatCapacity(capacityKw)} ${preset.label} (Grid Tariff ₹${tariffInr.toFixed(2)}/kWh)`
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <span>Request Detailed PVsyst Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Results & Chart Column */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Annual Yield</p>
              <p className="mt-1 text-xl font-bold text-slate-900 font-mono tabular-nums">
                {results.annualMwh.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-slate-500">MWh / year</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Annual Savings</p>
              <p className="mt-1 text-xl font-bold text-emerald-700 font-mono tabular-nums">
                {results.annualSavingsCr >= 1
                  ? `₹${results.annualSavingsCr.toFixed(2)} Cr`
                  : `₹${results.annualSavingsLakhs.toFixed(1)} L`}
              </p>
              <p className="text-xs text-slate-500">Estimated / year</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">Simple Payback</p>
              <p className="mt-1 text-xl font-bold text-[#0B3B78] font-mono tabular-nums">
                {results.paybackYears.toFixed(1)} yrs
              </p>
              <p className="text-xs text-slate-500">25-yr plant life</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500">CO₂ Abated</p>
              <p className="mt-1 text-xl font-bold text-slate-900 font-mono tabular-nums">
                {results.co2TonnesPerYear.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-slate-500">Tonnes / year</p>
            </div>
          </div>

          {/* 10-Year Cumulative Savings SVG Bar Visualization */}
          <div className="p-5 bg-slate-900 text-white rounded-xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs text-slate-400">10-Year Cumulative Gross Tariff Savings</p>
                <p className="text-lg font-bold font-mono tabular-nums text-emerald-400">
                  ₹{maxBar.toFixed(2)} Cr Projected
                </p>
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                Est. CapEx: ₹{results.estimatedCapexCr.toFixed(2)} Cr
              </span>
            </div>

            <div className="grid grid-cols-10 gap-2 items-end h-32 pt-4">
              {results.tenYearBars.map((bar) => {
                const heightPct = Math.max(12, Math.round((bar.valueCr / maxBar) * 100));
                return (
                  <div key={bar.year} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full bg-emerald-500/85 hover:bg-emerald-400 rounded-t transition-all duration-200"
                      style={{ height: `${heightPct}%` }}
                      title={`${bar.year}: ₹${bar.valueCr.toFixed(2)} Cr`}
                    />
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      {bar.year}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
