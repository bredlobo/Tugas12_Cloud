import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  GitBranch,
  Globe,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import MetricCard from '../components/MetricCard';
import StatusBadge from '../components/StatusBadge';
import { cloudServices, initialMetrics, recentDeployments } from '../data/cloudData';
import { groupInfo, teamMembers } from '../data/teamData';

const CATEGORIES = ['Semua', 'Edge & CDN', 'Compute', 'Database Terdistribusi', 'Observability'];

const METRIC_ICONS = {
  uptime: ShieldCheck,
  latency: Zap,
  nodes: Server,
  throughput: Activity,
};

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [metrics, setMetrics] = useState(initialMetrics);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Baru saja');

  const handleRefreshTelemetry = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const simulatedLatency = Math.floor(19 + Math.random() * 9);
      const simulatedRpm = (14.2 + Math.random() * 1.6).toFixed(1);
      const simulatedHit = (95.8 + Math.random() * 1.1).toFixed(1);

      setMetrics((prev) =>
        prev.map((m) => {
          if (m.id === 'latency') {
            return { ...m, value: `${simulatedLatency} ms` };
          }
          if (m.id === 'throughput') {
            return {
              ...m,
              value: `${simulatedRpm}K/mnt`,
              delta: `Cache Hit ${simulatedHit}%`,
            };
          }
          return m;
        })
      );
      setLastUpdated(
        new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
      setIsRefreshing(false);
    }, 350);
  };

  const filteredServices = useMemo(() => {
    return cloudServices.filter((svc) => {
      const matchCategory = selectedCategory === 'Semua' || svc.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.region.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        svc.protocol.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pb-16">
      {/* Hero Overview Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-grid-slate">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1 text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{groupInfo.courseName} • Tugas 12</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                Portal Observabilitas & Katalog{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Infrastruktur Awan Terdistribusi
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                <strong>AwanPulse</strong> menyajikan simulasi dasbor pemantauan node multi-region,
                katalog mikroservis tepi jaringan (Edge), serta dokumentasi arsitektur deployment
                modern berbasis Vite, React, dan Vercel.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/anggota"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                  <Users className="h-4 w-4 text-sky-400" />
                  Lihat Profil Anggota
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/status-layanan"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <Activity className="h-4 w-4 text-emerald-600" />
                  Pantau Status Node
                </Link>

                <Link
                  to="/arsitektur"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  Pelajari Arsitektur
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Live Cluster Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Edge Cluster Telemetry
                    </span>
                  </div>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-sky-300 ring-1 ring-slate-700">
                    cgk1 • Jakarta PoP
                  </span>
                </div>

                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3.5 py-2.5">
                    <span className="text-slate-400">Platform Deployment</span>
                    <span className="font-semibold text-white">Vercel Serverless CDN</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3.5 py-2.5">
                    <span className="text-slate-400">Protokol Jaringan</span>
                    <span className="font-semibold text-emerald-400">HTTP/3 + Anycast BGP</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-800/70 px-3.5 py-2.5">
                    <span className="text-slate-400">Ketergantungan Eksternal</span>
                    <span className="font-semibold text-sky-300">Mandiri (Zero API Key)</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-400">
                  <span>Pembaruan state: {lastUpdated}</span>
                  <button
                    type="button"
                    onClick={handleRefreshTelemetry}
                    disabled={isRefreshing}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-sans text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                    Segarkan Metrik
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Container */}
      <div className="mx-auto mt-8 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* KPI Metric Cards */}
        <section aria-label="Ringkasan Metrik Utama">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <MetricCard
                key={m.id}
                icon={METRIC_ICONS[m.id]}
                label={m.label}
                value={m.value}
                delta={m.delta}
                trend={m.trend}
                sublabel={m.sublabel}
              />
            ))}
          </div>
        </section>

        {/* Cloud Service Catalog */}
        <section aria-labelledby="catalog-heading" className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="catalog-heading"
                className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
              >
                Katalog Layanan Komputasi Terdistribusi
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Daftar komponen mikroservis awan beserta wilayah replikasi, protokol, dan latensi
                rata-rata.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari layanan atau region..."
                aria-label="Cari layanan atau region"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Service Cards Grid */}
          {filteredServices.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm font-semibold text-slate-800">
                Tidak ada layanan yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Semua');
                }}
                className="mt-3 text-xs font-semibold text-blue-600 hover:underline"
              >
                Atur ulang filter katalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((svc) => (
                <article
                  key={svc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {svc.category === 'Compute' && <Cpu className="h-3.5 w-3.5 text-blue-600" />}
                        {svc.category === 'Edge & CDN' && (
                          <Globe className="h-3.5 w-3.5 text-indigo-600" />
                        )}
                        {svc.category === 'Database Terdistribusi' && (
                          <Database className="h-3.5 w-3.5 text-emerald-600" />
                        )}
                        {svc.category === 'Observability' && (
                          <Activity className="h-3.5 w-3.5 text-amber-600" />
                        )}
                        {svc.category}
                      </span>
                      <StatusBadge status={svc.status} />
                    </div>

                    <h3 className="mt-3.5 text-base font-bold text-slate-900">{svc.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {svc.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                      <div>
                        <span className="block font-sans text-[11px] text-slate-400">Region</span>
                        <span className="font-semibold text-slate-700">{svc.region}</span>
                      </div>
                      <div>
                        <span className="block font-sans text-[11px] text-slate-400">Latensi</span>
                        <span className="font-semibold text-slate-700">{svc.latencyMs} ms</span>
                      </div>
                      <div>
                        <span className="block font-sans text-[11px] text-slate-400">Uptime</span>
                        <span className="font-semibold text-emerald-700">{svc.uptime}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Bottom Two-Column Section: Deployment Activity & Team Quick Banner */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Recent CI/CD Deployments */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Aktivitas Pipeline CI/CD Terbaru
                </h2>
                <p className="text-xs text-slate-500">
                  Integrasi otomatis GitHub Repository menuju Vercel Production Edge
                </p>
              </div>
              <Link
                to="/arsitektur"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Detail Alur →
              </Link>
            </div>

            <div className="mt-5 divide-y divide-slate-100">
              {recentDeployments.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {item.message}
                      </p>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2.5 pl-6 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 font-mono text-slate-700">
                        <GitBranch className="h-3 w-3 text-blue-600" />
                        {item.branch} ({item.commitHash})
                      </span>
                      <span>•</span>
                      <span>{item.environment}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 pl-6 sm:pl-0">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">
                      <Clock className="h-3 w-3" />
                      {item.duration}
                    </span>
                    <span className="text-xs text-slate-400">{item.timeAgo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Quick Access Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 text-white shadow-sm lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300 ring-1 ring-white/15">
                <Users className="h-3.5 w-3.5" />
                Tim Pengembang Proyek
              </span>
              <h2 className="mt-3 text-xl font-bold tracking-tight">
                {groupInfo.groupName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Aplikasi ini disusun secara kolaboratif oleh {teamMembers.length} anggota tim dengan
                pembagian peran arsitektur awan, antarmuka pengguna, telemetri sistem, dan pengujian
                kualitas.
              </p>

              <div className="mt-5 flex -space-x-2 overflow-hidden">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    title={member.name}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${member.accentColor} text-xs font-bold text-white ring-2 ring-slate-900`}
                  >
                    {member.initials}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <Link
                to="/anggota"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-blue-50"
              >
                Buka Halaman Profil Anggota
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
