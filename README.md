# AwanPulse — Tugas 12 Komputasi Awan dan Terdistribusi

Aplikasi web front-end modern dan responsif berbasis **Vite + React + Tailwind CSS** yang dirancang untuk memenuhi **Tugas 12** mata kuliah **Komputasi Awan dan Terdistribusi** dan siap di-deploy gratis ke **Vercel**.

## Fitur & Halaman Utama

1. **Beranda (`/`)**: Dashboard ringkasan SLA & metrik klaster tepi (Edge), katalog layanan komputasi awan terdistribusi dengan pencarian & filter kategori interaktif, serta log aktivitas pipeline CI/CD.
2. **Profil Anggota (`/anggota` atau `/team`)**: Halaman khusus profil tim pengembang secara terstruktur (Nama, NIM, Peran & Kontribusi, ringkasan singkat, serta matriks pembagian tugas).
3. **Status Layanan (`/status-layanan`)**: Visualisasi riwayat uptime 30 hari per layanan, tabel node multi-region dengan fitur simulasi uji ping RTT interaktif, dan riwayat insiden.
4. **Arsitektur Sistem (`/arsitektur`)**: Diagram alur Continuous Deployment (GitHub → Vercel Edge CDN) dan eksplorasi spesifikasi teknis tiap lapisan sistem.

## Cara Mengubah Data Anggota Kelompok

Buka berkas `src/data/teamData.js`, lalu sesuaikan nilai placeholder `[Nama Kelompok]`, `[Nama Anggota 1]`, `[NIM]`, dan `[Peran & Kontribusi]` sesuai anggota kelompok Anda.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

## Verifikasi Build Sebelum Deploy ke Vercel

```bash
npm run build
npm run preview
```

Proyek telah dilengkapi berkas `vercel.json` agar *client-side routing* (seperti akses langsung ke `/anggota` atau `/arsitektur`) berjalan mulus tanpa error `404` di Vercel.
