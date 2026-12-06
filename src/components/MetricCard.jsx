import React from 'react';

export default function MetricCard({ icon: Icon, label, value, delta, trend = 'positive', sublabel }) {
  const trendStyles =
    trend === 'positive'
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
      : trend === 'warning'
      ? 'bg-amber-50 text-amber-700 ring-amber-600/20'
      : 'bg-slate-100 text-slate-700 ring-slate-500/20';

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-medium text-slate-600">{label}</span>
        {Icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-blue-600 ring-1 ring-slate-200/70 transition-colors group-hover:bg-blue-50">
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2.5">
        <span className="font-mono text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {value}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-500">{sublabel}</span>
        {delta && (
          <span
            className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-medium ring-1 ring-inset ${trendStyles}`}
          >
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
