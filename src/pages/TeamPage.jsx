import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  FileCode,
  GraduationCap,
  Info,
  Mail,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { groupInfo, teamMembers } from '../data/teamData';

export default function TeamPage() {
  const [showEditHint, setShowEditHint] = useState(true);

  return (
    <div className="pb-16">
      <PageHeader
        badge="Profil Tim Pengembang • Tugas 12"
        title="Profil Anggota Kelompok"
        description="Daftar lengkap identitas, Nomor Induk Mahasiswa (NIM), peran teknis, serta rincian kontribusi setiap anggota dalam pengembangan aplikasi Komputasi Awan dan Terdistribusi."
        actions={
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700">
            <Users className="h-4 w-4 text-blue-600" />
            <span>Total Anggota: {teamMembers.length} Mahasiswa</span>
          </div>
        }
      />

      <div className="mx-auto mt-8 max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Helper Banner for Easy Customization */}
        {showEditHint && (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:px-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <div className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                <span className="font-bold text-slate-900">Panduan Pengisian Cepat:</span> Seluruh
                placeholder{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                  [Nama Anggota]
                </code>
                ,{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                  [NIM]
                </code>
                , dan{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                  [Peran & Kontribusi]
                </code>{' '}
                terpusat di satu berkas{' '}
                <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                  src/data/teamData.js
                </code>{' '}
                agar mudah diperbarui sebelum di-push ke GitHub.
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowEditHint(false)}
              className="shrink-0 self-end rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 sm:self-center"
            >
              Sembunyikan
            </button>
          </div>
        )}

        {/* Group Academic Metadata Card */}
        <section
          aria-label="Identitas Kelompok dan Mata Kuliah"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Identitas Kelompok</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{groupInfo.groupName}</p>
                <p className="mt-0.5 text-xs text-slate-500">Kelas: {groupInfo.classCode}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Mata Kuliah</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{groupInfo.courseName}</p>
                <p className="mt-0.5 text-xs text-slate-500">{groupInfo.semester}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Dosen Pengampu</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{groupInfo.lecturer}</p>
                <p className="mt-0.5 text-xs text-slate-500">Penilaian Tugas 12</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Target Deployment</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  {groupInfo.deploymentPlatform}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">CI/CD Otomatis via GitHub</p>
              </div>
            </div>
          </div>
        </section>

        {/* Member Cards Grid */}
        <section aria-labelledby="member-cards-heading">
          <h2 id="member-cards-heading" className="sr-only">
            Daftar Kartu Profil Anggota
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {teamMembers.map((member, idx) => (
              <article
                key={member.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:border-blue-200 hover:shadow-md"
              >
                <div className="p-6">
                  {/* Top Header: Avatar + Name + NIM */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${member.accentColor} text-lg font-extrabold text-white shadow-sm`}
                    >
                      {member.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Anggota 0{idx + 1}
                        </span>
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-200">
                          NIM: {member.nim}
                        </span>
                      </div>

                      <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                        {member.name}
                      </h3>

                      <div className="mt-2">
                        <span
                          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${member.badgeStyle}`}
                        >
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Short Bio / Summary */}
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{member.summary}</p>

                  {/* Concrete Contributions List */}
                  <div className="mt-5 rounded-xl bg-slate-50/90 p-4 ring-1 ring-inset ring-slate-200/60">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Rincian Kontribusi Utama
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {member.contributions.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Skills & Contact Placeholders */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/50 px-6 py-3.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-600 transition hover:text-blue-600"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1 font-medium text-slate-600 transition hover:text-blue-600"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Kontak
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Structured Contribution Matrix Table */}
        <section
          aria-labelledby="matrix-heading"
          className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200/80 px-6 py-5">
            <div className="flex items-center gap-2">
              <FileCode className="h-5 w-5 text-blue-600" />
              <h2 id="matrix-heading" className="text-lg font-bold text-slate-900">
                Matriks Ringkasan Pembagian Tugas
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Rekapitulasi terstruktur peran anggota untuk memudahkan verifikasi dan penilaian tugas.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th scope="col" className="px-6 py-3.5">
                    No
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Nama Anggota
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    NIM
                  </th>
                  <th scope="col" className="px-6 py-3.5">
                    Peran & Fokus Modul
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {teamMembers.map((m, idx) => (
                  <tr key={m.id} className="transition hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                      {m.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-mono text-xs text-slate-600">
                      {m.nim}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{m.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
