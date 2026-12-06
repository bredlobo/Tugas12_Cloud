import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Laptop,
  Shield,
  Terminal,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { architectureLayers } from '../data/cloudData';

const PIPELINE_STEPS = [
  {
    title: 'Local Development',
    tech: 'Vite + React + Tailwind',
    desc: 'Pengembangan komponen modular & pengujian HMR lokal',
    icon: Laptop,
    accent: 'bg-blue-50 text-blue-600 ring-blue-200',
  },
  {
    title: 'Version Control',
    tech: 'GitHub Repository',
    desc: 'Push kode sumber & pemicu webhook otomatis pada branch utama',
    icon: GitBranch,
    accent: 'bg-indigo-50 text-indigo-600 ring-indigo-200',
  },
  {
    title: 'Serverless Build',
    tech: 'Vercel Build Container',
    desc: 'Eksekusi npm run build untuk bundel aset statis teroptimasi',
    icon: Cpu,
    accent: 'bg-violet-50 text-violet-600 ring-violet-200',
  },
  {
    title: 'Global Edge CDN',
    tech: 'Anycast Multi-Region PoP',
    desc: 'Distribusi aset ke server terdekat pengguna dengan HTTPS otomatis',
    icon: Globe,
    accent: 'bg-emerald-50 text-emerald-600 ring-emerald-200',
  },
];

export default function ArchitecturePage() {
  const [activeLayerId, setActiveLayerId] = useState(architectureLayers[0].id);

  const activeLayer =
    architectureLayers.find((layer) => layer.id === activeLayerId) || architectureLayers[0];

  return (
    <div className="pb-16">
      <PageHeader
        badge="System Blueprint • Cloud & Edge"
        title="Arsitektur Sistem & Alur Deployment"
        description="Rancangan topologi aplikasi front-end modern berbasis arsitektur Jamstack/Edge yang menggabungkan kecepatan build Vite, skalabilitas CDN terdistribusi Vercel, dan ketahanan tanpa server."
      />

      <div className="mx-auto mt-8 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Visual End-to-End CI/CD Flow Diagram */}
        <section
          aria-labelledby="pipeline-flow-heading"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center gap-2">
            <Cloud className="h-5 w-5 text-blue-600" />
            <h2 id="pipeline-flow-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
              Alur End-to-End Continuous Deployment (GitHub → Vercel Edge)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Setiap perubahan kode yang di-push ke GitHub secara otomatis dibangun dan direplikasi ke
            jaringan tepi global tanpa intervensi manual.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-4">
            {PIPELINE_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative flex flex-col">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition hover:border-blue-200 hover:bg-white hover:shadow-sm">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${step.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-400">
                          TAHAP 0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-blue-600">
                        {step.tech}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {index < PIPELINE_STEPS.length - 1 && (
                    <div className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 md:flex">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Layer Inspector */}
        <section aria-labelledby="layer-inspector-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Layer Selector List */}
          <div className="space-y-3 lg:col-span-5">
            <div className="mb-2">
              <h2 id="layer-inspector-heading" className="text-lg font-bold text-slate-900">
                Eksplorasi Lapisan Arsitektur
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Pilih salah satu lapisan di bawah untuk melihat spesifikasi teknis dan konsep
                komputasi terdistribusinya.
              </p>
            </div>

            {architectureLayers.map((layer) => {
              const selected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-blue-600 bg-blue-50/60 shadow-sm ring-1 ring-blue-600'
                      : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        selected ? 'text-blue-600' : 'text-slate-400'
                      }`}
                    >
                      LAYER {layer.step}
                    </span>
                    <Layers
                      className={`h-4 w-4 ${selected ? 'text-blue-600' : 'text-slate-400'}`}
                    />
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                    {layer.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{layer.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Active Layer Detail Panel */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
              <span>LAYER {activeLayer.step}</span>
              <span>•</span>
              <span>{activeLayer.cloudConcept}</span>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {activeLayer.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-semibold text-blue-600 sm:text-sm">
              {activeLayer.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {activeLayer.summary}
            </p>

            <div className="mt-6 rounded-2xl bg-slate-50 p-5 ring-1 ring-inset ring-slate-200/70">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Spesifikasi Implementasi Teknis
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeLayer.specs.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Shield className="h-4 w-4 text-blue-600" />
                  Keunggulan Ketersediaan Tinggi
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Tanpa database tunggal yang menjadi titik kegagalan (Single Point of Failure),
                  aplikasi tetap responsif meski salah satu node regional mengalami pemeliharaan.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <Code2 className="h-4 w-4 text-indigo-600" />
                  Dukungan SPA Routing (vercel.json)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Dilengkapi konfigurasi rewrite ke{' '}
                  <code className="font-mono text-slate-800">/index.html</code> agar akses langsung
                  ke rute <code className="font-mono text-slate-800">/anggota</code> bebas error
                  404 di produksi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Build & Deployment Verification Reference Card */}
        <section className="rounded-2xl bg-slate-900 p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Terminal className="h-4 w-4" />
                <span>Standar Kesiapan Produksi</span>
              </div>
              <h2 className="mt-2 text-xl font-bold">
                Siap Di-build & Di-deploy Gratis di Vercel
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Proyek ini menggunakan konfigurasi standar Vite dengan output direktori{' '}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-sky-300">
                  dist
                </code>{' '}
                yang otomatis dikenali oleh Vercel saat repositori GitHub dihubungkan.
              </p>
            </div>

            <div className="rounded-xl bg-slate-950/80 p-4 font-mono text-xs text-slate-200 ring-1 ring-slate-800">
              <div className="text-slate-500"># Verifikasi build sebelum git push</div>
              <div className="mt-1 text-emerald-400">$ npm install</div>
              <div className="text-emerald-400">$ npm run build</div>
              <div className="text-sky-400">$ npm run preview</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
