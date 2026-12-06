import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Globe, Server } from 'lucide-react';
import { groupInfo } from '../data/teamData';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand & Course Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-sky-400">
                <Cloud className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                AwanPulse
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Portal pemantauan layanan dan katalog infrastruktur terdistribusi untuk memenuhi{' '}
              <span className="font-semibold text-slate-800">{groupInfo.assignmentTitle}</span> pada
              mata kuliah {groupInfo.courseName}.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                <Globe className="h-3.5 w-3.5 text-blue-600" />
                {groupInfo.deploymentPlatform}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                <Server className="h-3.5 w-3.5 text-emerald-600" />
                Vite + React + Tailwind CSS
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Navigasi Portal
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-600 transition hover:text-blue-600">
                  Beranda & Katalog Layanan
                </Link>
              </li>
              <li>
                <Link
                  to="/status-layanan"
                  className="text-slate-600 transition hover:text-blue-600"
                >
                  Status Layanan & Node
                </Link>
              </li>
              <li>
                <Link to="/arsitektur" className="text-slate-600 transition hover:text-blue-600">
                  Arsitektur & CI/CD
                </Link>
              </li>
              <li>
                <Link to="/anggota" className="text-slate-600 transition hover:text-blue-600">
                  Profil Anggota Kelompok
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Informasi Akademik
            </h3>
            <dl className="mt-3 space-y-2 text-sm text-slate-600">
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <dt className="text-slate-500">Kelompok:</dt>
                <dd className="font-medium text-slate-800">{groupInfo.groupName}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                <dt className="text-slate-500">Kelas:</dt>
                <dd className="font-medium text-slate-800">{groupInfo.classCode}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Semester:</dt>
                <dd className="font-medium text-slate-800">{groupInfo.semester}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {groupInfo.groupName} — Mata Kuliah {groupInfo.courseName}.</p>
          <p className="font-mono">Stateless SPA • Zero External API Keys Required</p>
        </div>
      </div>
    </footer>
  );
}
