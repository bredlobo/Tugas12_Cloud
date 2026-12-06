/**
 * DATA PROFIL KELOMPOK & ANGGOTA — TUGAS 12 KOMPUTASI AWAN DAN TERDISTRIBUSI
 * --------------------------------------------------------------------------
 * Silakan ubah teks berformat [Placeholder] di bawah ini sesuai dengan data
 * anggota kelompok Anda. Perubahan otomatis tampil di halaman /anggota & Beranda.
 */

export const groupInfo = {
  groupName: 'Kelompok 1',
  courseName: 'Komputasi Awan dan Terdistribusi',
  assignmentTitle: 'Tugas 12 — Cloud Front-End & Global Edge Deployment',
  classCode: 'IF-48-06',
  lecturer: 'Daffa Maulana Hibban',
  semester: 'Semester Ganjil / Semester 5',
  repositoryUrl: 'https://github.com/bredlobo/Tugas12_Cloud',
  deploymentPlatform: 'Vercel Global Edge Network',
};

export const teamMembers = [
  {
    id: 1,
    name: 'Aloysius Axel Adriano',
    nim: '103012400419',
    role: 'Lead Front-End & UI/UX Engineer',
    initials: 'AA',
    accentColor: 'from-blue-600 to-indigo-600',
    badgeStyle: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    summary:
      'Merancang sistem desain antarmuka modern yang responsif di perangkat mobile maupun desktop, serta membangun komponen navigasi, kartu metrik, dan halaman Beranda.',
    contributions: [
      'Implementasi komponen layout responsif menggunakan React + Tailwind CSS',
      'Pembuatan dashboard Beranda, katalog layanan awan, dan filter interaktif',
      'Standarisasi tipografi, kontras warna aksesibel, dan navigasi multi-halaman',
    ],
    skills: ['React 18', 'Tailwind CSS', 'Responsive UI'],
    github: 'https://github.com/bredlobo/Tugas12_Cloud',
  },
  {
    id: 2,
    name: 'Nafthali Fathania Raissa Putri Yulianto',
    nim: '103012400217',
    role: 'Distributed Systems & Telemetry Developer',
    initials: 'NF',
    accentColor: 'from-emerald-600 to-teal-600',
    badgeStyle: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    summary:
      'Mengembangkan simulasi pemantauan status layanan multi-region, visualisasi uptime 30 hari, serta pengujian latensi node terdistribusi menggunakan state lokal.',
    contributions: [
      'Pengembangan halaman Status Layanan (/status-layanan) & riwayat insiden',
      'Simulasi pengukuran RTT latensi antar-region (Jakarta, Singapura, Tokyo, Virginia)',
      'Pemodelan data metrik SLA, throughput, dan status kesehatan klaster',
    ],
    skills: ['State Management', 'Service Monitoring', 'Distributed Nodes'],
    github: 'https://github.com/bredlobo/Tugas12_Cloud',
  },
  {
    id: 3,
    name: 'Bred Jonatan Lobo',
    nim: '103012400399',
    role: 'Cloud Architect & Deployment Lead',
    initials: 'BJ',
    accentColor: 'from-violet-600 to-purple-600',
    badgeStyle: 'bg-violet-50 text-violet-700 ring-violet-600/20',
    summary:
      'Bertanggung jawab merancang topologi arsitektur front-end di jaringan Edge, mengonfigurasi pipeline CI/CD GitHub ke Vercel, serta memastikan routing SPA berjalan tanpa kendala.',
    contributions: [
      'Konfigurasi repositori GitHub, vercel.json rewrite, dan deployment produksi di Vercel',
      'Penyusunan halaman Arsitektur Sistem & dokumentasi alur CI/CD',
      'Pengujian performa build statis (npm run build) dan optimasi aset produksi',
    ],
    skills: ['Vercel Edge', 'CI/CD GitHub', 'Cloud Architecture'],
    github: 'https://github.com/bredlobo',
  },
  {
    id: 4,
    name: 'Muhammad Rafiul Izzah',
    nim: '103012430004',
    role: 'Quality Assurance & Technical Writer',
    initials: 'MR',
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
    github: 'https://github.com/bredlobo/Tugas12_Cloud',
  },
];
