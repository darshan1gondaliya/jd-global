import React from 'react';
import {
  Activity,
  CalendarDays,
  CalendarRange,
  ClipboardCheck,
  Clock,
  Gauge,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import { OM_DAILY_REPORT_FIELDS, OM_REPORTING_CADENCE } from '../data/companyData';

const FIELD_ICONS = [Sun, Zap, Activity, Sun, Gauge, Clock, ClipboardCheck, Wrench] as const;

const CADENCE_ICONS = {
  Daily: CalendarDays,
  Weekly: Wrench,
  Monthly: Gauge,
  Quarterly: CalendarRange,
} as const;

export const OmReporting: React.FC = () => {
  return (
    <div className="rounded-[1.6rem] border border-[#d7ebc8] bg-[#f7fbf3] p-5 sm:p-8 space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="space-y-3 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            Plant reporting
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Reports the plant owner receives
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A generation report goes out every day. The same plant is then reviewed weekly, monthly, and quarterly.
          </p>
        </div>
        <p className="text-xs font-medium text-slate-500 lg:text-right">
          Client name and site location withheld
        </p>
      </div>

      <ol className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {OM_REPORTING_CADENCE.map((item, index) => {
          const Icon = CADENCE_ICONS[item.period];
          return (
            <li key={item.period} className="relative bg-white border border-[#e1ecd8] rounded-2xl px-4 py-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eef8e6] text-[#0b2a6b]">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono text-slate-400">0{index + 1}</span>
              </div>
              <p className="mt-3 text-base font-bold text-[#0b2a6b]">{item.period}</p>
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-[#0b2a6b] text-white rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#7ac943]">
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7ac943]">
                Daily power generation report
              </p>
              <p className="text-sm text-[#d5e0f5]">Sent to the plant owner every day</p>
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {OM_DAILY_REPORT_FIELDS.map((field, index) => {
              const Icon = FIELD_ICONS[index];
              return (
                <li key={field} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                  <Icon className="w-4 h-4 shrink-0 text-[#7ac943]" aria-hidden="true" />
                  <span className="text-sm text-white">{field}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {OM_REPORTING_CADENCE.map((item) => {
            const Icon = CADENCE_ICONS[item.period];
            return (
              <article key={item.period} className="bg-white border border-[#e1ecd8] rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0b2a6b] text-white">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[#0b2a6b]">{item.period}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
