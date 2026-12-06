/**
 * DATA PROFIL KELOMPOK & ANGGOTA — TUGAS 12 KOMPUTASI AWAN DAN TERDISTRIBUSI
 * --------------------------------------------------------------------------
 * Silakan ubah teks berformat [Placeholder] di bawah ini sesuai dengan data
 * anggota kelompok Anda. Perubahan otomatis tampil di halaman /anggota & Beranda.
 */

export const groupInfo = {
  groupName: '[Nama Kelompok / Kelompok XX]',
  courseName: 'Komputasi Awan dan Terdistribusi',
  assignmentTitle: 'Tugas 12 — Cloud Front-End & Global Edge Deployment',
  classCode: '[Kelas, misal: TI-5A]',
  lecturer: '[Nama Dosen Pengampu, S.Kom., M.Kom.]',
  semester: 'Semester Ganjil / Semester 5',
  repositoryUrl: 'https://github.com/username/tugas-12-cloud-computing',
  deploymentPlatform: 'Vercel Global Edge Network',
};

export const teamMembers = [
  {
    id: 1,
    name: '[Nama Anggota 1]',
    nim: '[NIM Anggota 1 — contoh: 220101001]',
    role: '[Peran & Kontribusi — contoh: Cloud Architect & Deployment Lead]',
    initials: 'A1',
    accentColor: 'from-blue-600 to-indigo-600',
    badgeStyle: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    summary:
      'Bertanggung jawab merancang topologi arsitektur front-end di jaringan Edge, mengonfigurasi pipeline CI/CD GitHub ke Vercel, serta memastikan routing SPA berjalan tanpa kendala.',
    contributions: [
      'Konfigurasi repositori GitHub, vercel.json rewrite, dan deployment produksi',
      'Penyusunan halaman Arsitektur Sistem & dokumentasi alur CI/CD',
      'Pengujian performa build statis (npm run build) dan optimasi aset',
    ],
    skills: ['Vercel Edge', 'CI/CD GitHub', 'Cloud Architecture'],
    github: 'https://github.com/username-anggota-1',
    email: 'anggota1@mahasiswa.ac.id',
  },
  {
    id: 2,
    name: '[Nama Anggota 2]',
    nim: '[NIM Anggota 2 — contoh: 220101002]',
    role: '[Peran & Kontribusi — contoh: Lead Front-End & UI/UX Engineer]',
    initials: 'A2',
    accentColor: 'from-emerald-600 to-teal-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    summary:
      'Merancang sistem desain antarmuka modern yang responsif di perangkat mobile maupun desktop, serta membangun komponen navigasi, kartu metrik, dan halaman Beranda.',
    contributions: [
      'Implementasi komponen layout responsif menggunakan React + Tailwind CSS',
      'Pembuatan dashboard Beranda, katalog layanan awan, dan filter interaktif',
      'Standarisasi tipografi, kontras warna aksesibel, dan navigasi multi-halaman',
    ],
    skills: ['React 18', 'Tailwind CSS', 'Responsive UI'],
    github: 'https://github.com/username-anggota-2',
    email: 'anggota2@mahasiswa.ac.id',
  },
  {
    id: 3,
    name: '[Nama Anggota 3]',
    nim: '[NIM Anggota 3 — contoh: 220101003]',
    role: '[Peran & Kontribusi — contoh: Distributed Systems & Telemetry Developer]',
    initials: 'A3',
    accentColor: 'from-violet-600 to-purple-600',
    badgeStyle: 'bg-violet-50 text-violet-700 ring-violet-600/20',
    summary:
      'Mengembangkan simulasi pemantauan status layanan multi-region, visualisasi uptime 30 hari, serta pengujian latensi node terdistribusi menggunakan state lokal.',
    contributions: [
      'Pengembangan halaman Status Layanan (/status-layanan) & riwayat insiden',
      'Simulasi pengukuran RTT latensi antar-region (Jakarta, Singapura, Tokyo, Virginia)',
      'Pemodelan data metrik SLA, throughput, dan status kesehatan klaster',
    ],
    skills: ['State Management', 'Service Monitoring', 'Distributed Nodes'],
    github: 'https://github.com/username-anggota-3',
    email: 'anggota3@mahasiswa.ac.id',
  },
  {
    id: 4,
    name: '[Nama Anggota 4]',
    nim: '[NIM Anggota 4 — contoh: 220101004]',
    role: '[Peran & Kontribusi — contoh: Quality Assurance & Technical Writer]',
    initials: 'A4',
    accentColor: 'from-amber-500 to-orange-600',
    badgeStyle: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    summary:
      'Melakukan validasi kualitas antarmuka lintas ukuran layar, menyusun struktur informasi halaman Profil Anggota, serta memverifikasi kelengkapan ketentuan Tugas 12.',
    contributions: [
      'Penyusunan halaman Profil Anggota (/anggota) & matriks pembagian tugas',
      'Pengujian lintas viewport (Mobile 375px, Tablet 768px, Desktop 1440px)',
      'Dokumentasi panduan instalasi lokal, verifikasi build, dan laporan pengujian',
    ],
    skills: ['QA Testing', 'Technical Docs', 'Web Accessibility'],
    github: 'https://github.com/username-anggota-4',
    email: 'anggota4@mahasiswa.ac.id',
  },
];
