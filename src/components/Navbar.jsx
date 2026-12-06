import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Cloud,
  Activity,
  Layers,
  Users,
  LayoutDashboard,
  Menu,
  X,
  CheckCircle2,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', icon: LayoutDashboard, end: true },
  { to: '/status-layanan', label: 'Status Layanan', icon: Activity },
  { to: '/arsitektur', label: 'Arsitektur', icon: Layers },
  { to: '/anggota', label: 'Profil Anggota', icon: Users },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isTeamAlias = location.pathname === '/team';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sky-400 shadow-sm ring-1 ring-slate-800">
            <Cloud className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                AwanPulse
              </span>
              <span className="hidden rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 ring-1 ring-inset ring-slate-200 sm:inline-block">
                TUGAS 12
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              Komputasi Awan & Terdistribusi
            </span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-1" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => {
                  const active = isActive || (item.to === '/anggota' && isTeamAlias);
                  return `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`;
                }}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Cluster Pill & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <NavLink
            to="/status-layanan"
            className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100/70 lg:inline-flex"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Vercel Edge Ready</span>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Buka menu navigasi"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi Mobile">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => {
                    const active = isActive || (item.to === '/anggota' && isTeamAlias);
                    return `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`;
                  }}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 ring-1 ring-inset ring-slate-200/70">
            <span>Status Klaster Global</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              99.98% Uptime
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
