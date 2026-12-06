import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Globe2,
  Radio,
  RefreshCw,
  Server,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { incidentLogs, regionNodes, uptimeServices } from '../data/cloudData';

export default function ServiceStatusPage() {
  const [nodes, setNodes] = useState(
    regionNodes.map((n) => ({ ...n, currentLatency: n.baseLatency }))
  );
  const [isPinging, setIsPinging] = useState(false);
  const [hoveredDay, setHoveredDay] = useState(null);

  const handleSimulatePing = () => {
    setIsPinging(true);
    setTimeout(() => {
      setNodes((prev) =>
        prev.map((node) => {
          const jitter = Math.floor(Math.random() * 11) - 4;
          const cpuJitter = Math.max(15, Math.min(88, node.cpuLoad + Math.floor(Math.random() * 9) - 4));
          return {
            ...node,
            currentLatency: Math.max(8, node.baseLatency + jitter),
            cpuLoad: cpuJitter,
          };
        })
      );
      setIsPinging(false);
    }, 400);
  };

  return (
    <div className="pb-16">
      <PageHeader
        badge="Live Cloud Health • Multi-Region"
        title="Status Layanan & Node Terdistribusi"
        description="Pemantauan ketersediaan (SLA Uptime) 30 hari terakhir, uji latensi Round-Trip Time (RTT) antar pusat data global, serta log riwayat insiden klaster."
        actions={
          <button
            type="button"
            onClick={handleSimulatePing}
            disabled={isPinging}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${isPinging ? 'animate-spin' : ''}`} />
            {isPinging ? 'Mengukur RTT...' : 'Uji Ping Multi-Region'}
          </button>
        }
      />

      <div className="mx-auto mt-8 max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Overall Status Banner */}
        <section
          aria-label="Ringkasan Kesehatan Klaster"
          className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                Layanan Inti Pengguna Beroperasi Normal (99.98% SLA)
              </h2>
              <p className="text-xs text-slate-600 sm:text-sm">
                Seluruh trafik utama di Asia Tenggara (cgk1 & sin1) stabil. Satu node agregasi log
                di Eropa sedang dalam pemantauan ringan.
              </p>
            </div>
          </div>
          <span className="self-start rounded-full bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20 sm:self-center">
            Auto-Failover: AKTIF
          </span>
        </section>

        {/* 30-Day Uptime Bars */}
        <section
          aria-labelledby="uptime-heading"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 id="uptime-heading" className="text-lg font-bold text-slate-900">
                Riwayat Ketersediaan (Uptime 30 Hari Terakhir)
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Arahkan kursor pada balok harian untuk melihat status operasional masing-masing
                komponen.
              </p>
            </div>
            {hoveredDay && (
              <div className="rounded-lg bg-slate-900 px-3 py-1 font-mono text-xs text-sky-300">
                {hoveredDay}
              </div>
            )}
          </div>

          <div className="mt-6 divide-y divide-slate-100">
            {uptimeServices.map((svc) => (
              <div key={svc.name} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Activity className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-bold text-slate-900">{svc.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {svc.uptimePercent} uptime
                    </span>
                    <StatusBadge status={svc.status} />
                  </div>
                </div>

                {/* 30-bar visual strip */}
                <div className="mt-3 grid grid-cols-30 gap-1" style={{ gridTemplateColumns: 'repeat(30, minmax(0, 1fr))' }}>
                  {svc.history.map((dayState, index) => {
                    const daysAgo = 29 - index;
                    const label =
                      daysAgo === 0 ? 'Hari ini' : `${daysAgo} hari lalu`;
                    const statusText =
                      dayState === 'ok'
                        ? '100% Normal'
                        : dayState === 'warn'
                        ? 'Degradasi Latensi Singkat'
                        : 'Gangguan';
                    const barColor =
                      dayState === 'ok'
                        ? 'bg-emerald-500 hover:bg-emerald-600'
                        : dayState === 'warn'
                        ? 'bg-amber-400 hover:bg-amber-500'
                        : 'bg-rose-500 hover:bg-rose-600';

                    return (
                      <div
                        key={index}
                        onMouseEnter={() =>
                          setHoveredDay(`${svc.name} • ${label}: ${statusText}`)
                        }
                        onMouseLeave={() => setHoveredDay(null)}
                        title={`${label}: ${statusText}`}
                        className={`h-7 cursor-pointer rounded-sm transition-transform hover:scale-y-110 ${barColor}`}
                      />
                    );
                  })}
                </div>

                <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                  <span>30 hari lalu</span>
                  <span>Hari ini</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Multi-Region Node Health Table */}
        <section
          aria-labelledby="region-nodes-heading"
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200/80 px-6 py-5">
            <div className="flex items-center gap-2">
              <Globe2 className="h-5 w-5 text-blue-600" />
              <h2 id="region-nodes-heading" className="text-lg font-bold text-slate-900">
                Topologi & Latensi Node Multi-Region
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Klik tombol &ldquo;Uji Ping Multi-Region&rdquo; di kanan atas untuk menyimulasikan
              pembacaan latensi jaringan secara langsung.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th scope="col" className="px-6 py-3.5">
                    Kode PoP / Region
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Lokasi Pusat Data
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Peran Node
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Beban CPU
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    RTT Latensi
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {nodes.map((node) => (
                  <tr key={node.code} className="transition hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Server className="h-4 w-4 text-slate-400" />
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-800">
                          {node.code}
                        </span>
                        <span className="font-mono text-xs text-slate-500">
                          ({node.regionCode})
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                      {node.location}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600">{node.role}</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              node.cpuLoad > 65 ? 'bg-amber-500' : 'bg-blue-600'
                            }`}
                            style={{ width: `${node.cpuLoad}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-slate-600">{node.cpuLoad}%</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-xs font-bold ${
                          node.currentLatency < 50
                            ? 'text-emerald-600'
                            : node.currentLatency < 120
                            ? 'text-blue-600'
                            : 'text-amber-600'
                        }`}
                      >
                        <Radio className="h-3.5 w-3.5" />
                        {node.currentLatency} ms
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <StatusBadge status={node.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Incident & Maintenance Timeline */}
        <section
          aria-labelledby="incident-heading"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            <h2 id="incident-heading" className="text-lg font-bold text-slate-900">
              Log Insiden & Pemeliharaan Terjadwal
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {incidentLogs.map((inc) => (
              <article
                key={inc.id}
                className="rounded-xl border border-slate-200/70 bg-slate-50/60 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {inc.severity === 'Degradasi Ringan' ? (
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    )}
                    <span className="font-mono text-xs font-bold text-slate-500">{inc.id}</span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs font-medium text-slate-500">{inc.date}</span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      inc.severity === 'Degradasi Ringan'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {inc.status}
                  </span>
                </div>

                <h3 className="mt-2 text-sm font-bold text-slate-900 sm:text-base">{inc.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {inc.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
