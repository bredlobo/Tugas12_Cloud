import React from 'react';

const STATUS_CONFIG = {
  operational: {
    label: 'Operasional',
    wrapper: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    dot: 'bg-emerald-500',
  },
  degraded: {
    label: 'Degradasi Ringan',
    wrapper: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/25',
    dot: 'bg-amber-500',
  },
  maintenance: {
    label: 'Pemeliharaan',
    wrapper: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20',
    dot: 'bg-blue-500',
  },
  down: {
    label: 'Gangguan',
    wrapper: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
    dot: 'bg-rose-500',
  },
};

export default function StatusBadge({ status = 'operational', customLabel, pulse = true }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.operational;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${cfg.wrapper}`}
    >
      <span className="relative flex h-2 w-2">
        {pulse && status === 'operational' && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${cfg.dot}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${cfg.dot}`} />
      </span>
      {customLabel || cfg.label}
    </span>
  );
}
