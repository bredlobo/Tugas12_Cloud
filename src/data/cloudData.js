export const initialMetrics = [
  {
    id: 'uptime',
    label: 'Global SLA Uptime',
    value: '99.98%',
    delta: '+0.02% vs target',
    trend: 'positive',
    sublabel: 'Rata-rata 30 hari seluruh node',
  },
  {
    id: 'latency',
    label: 'Median Edge Latency',
    value: '24 ms',
    delta: '-4 ms pekan ini',
    trend: 'positive',
    sublabel: 'Routing terdekat ap-southeast',
  },
  {
    id: 'nodes',
    label: 'Node Terdistribusi Aktif',
    value: '12 / 12',
    delta: '4 Region Global',
    trend: 'neutral',
    sublabel: 'Replikasi konsistensi kuorum',
  },
  {
    id: 'throughput',
    label: 'Permintaan Terlayani',
    value: '14.8K/mnt',
    delta: 'Cache Hit 96.4%',
    trend: 'positive',
    sublabel: 'Beban terdistribusi otomatis',
  },
];

export const cloudServices = [
  {
    id: 'svc-edge-gateway',
    name: 'Anycast Edge API Gateway',
    category: 'Edge & CDN',
    region: 'Global Multi-PoP',
    status: 'operational',
    uptime: '99.99%',
    latencyMs: 18,
    version: 'v2.4.1',
    protocol: 'HTTP/3 + TLS 1.3',
    description:
      'Gerbang masuk trafik terdistribusi dengan terminasi SSL di tepi jaringan (Edge) dan pembatasan laju pintar.',
  },
  {
    id: 'svc-compute-worker',
    name: 'Serverless Compute Workers',
    category: 'Compute',
    region: 'ap-southeast-1 (SG)',
    status: 'operational',
    uptime: '99.97%',
    latencyMs: 29,
    version: 'v3.1.0',
    protocol: 'Isolate V8 Runtime',
    description:
      'Eksekusi fungsi tanpa peladen (serverless) dengan waktu nyala dingin (cold-start) di bawah 5 milidetik.',
  },
  {
    id: 'svc-dist-kv',
    name: 'Distributed KV State Store',
    category: 'Database Terdistribusi',
    region: 'ap-southeast-3 (JKT)',
    status: 'operational',
    uptime: '99.99%',
    latencyMs: 14,
    version: 'v1.9.4',
    protocol: 'Raft Consensus / gRPC',
    description:
      'Penyimpanan kunci-nilai terdistribusi bereplikasi lintas zona dengan pembacaan latensi rendah dari node lokal.',
  },
  {
    id: 'svc-mesh-lb',
    name: 'Multi-Region Load Balancer',
    category: 'Edge & CDN',
    region: 'Global Anycast',
    status: 'operational',
    uptime: '100.0%',
    latencyMs: 11,
    version: 'v4.0.2',
    protocol: 'BGP Anycast + HealthCheck',
    description:
      'Penyeimbang beban otomatis dengan kemampuan failover instan apabila salah satu zona ketersediaan mengalami gangguan.',
  },
  {
    id: 'svc-telemetry-stream',
    name: 'Log & Telemetry Aggregator',
    category: 'Observability',
    region: 'eu-central-1 (FRA)',
    status: 'degraded',
    uptime: '99.84%',
    latencyMs: 68,
    version: 'v2.2.8',
    protocol: 'OpenTelemetry OTLP',
    description:
      'Pipa pengumpulan metrik, jejak terdistribusi (distributed tracing), dan indeksasi log terpusat secara asinkron.',
  },
  {
    id: 'svc-object-cdn',
    name: 'Immutable Static Asset Vault',
    category: 'Compute',
    region: 'Global Edge Cache',
    status: 'operational',
    uptime: '99.99%',
    latencyMs: 9,
    version: 'v5.0.0',
    protocol: 'Brotli + Immutable Hash',
    description:
      'Penyimpanan bundel hasil build Vite (HTML/CSS/JS) dengan invalidasi cache atomik setiap kali commit baru ter-deploy.',
  },
];

export const recentDeployments = [
  {
    id: 'dpl_9f82a1c',
    branch: 'main',
    commitHash: '8a4f91c',
    message: 'feat(ui): finalisasi katalog layanan & profil anggota kelompok',
    environment: 'Production (Vercel)',
    duration: '19 dtk',
    timeAgo: 'Baru saja',
    status: 'operational',
  },
  {
    id: 'dpl_7c31e0b',
    branch: 'feat/status-monitor',
    commitHash: '5d2e19b',
    message: 'feat(status): tambah simulasi ping RTT multi-region interaktif',
    environment: 'Preview URL',
    duration: '17 dtk',
    timeAgo: '2 jam lalu',
    status: 'operational',
  },
  {
    id: 'dpl_4a10f9d',
    branch: 'chore/setup-vite',
    commitHash: '1b90c3e',
    message: 'chore: inisialisasi Vite + React + Tailwind CSS & konfigurasi SPA',
    environment: 'Production (Vercel)',
    duration: '22 dtk',
    timeAgo: 'Kemarin',
    status: 'operational',
  },
];

export const regionNodes = [
  {
    code: 'cgk1',
    regionCode: 'ap-southeast-3',
    location: 'Jakarta, Indonesia',
    role: 'Primary Edge PoP',
    baseLatency: 14,
    cpuLoad: 32,
    memoryUsage: 48,
    status: 'operational',
  },
  {
    code: 'sin1',
    regionCode: 'ap-southeast-1',
    location: 'Singapura',
    role: 'Regional Compute & Replica',
    baseLatency: 22,
    cpuLoad: 44,
    memoryUsage: 56,
    status: 'operational',
  },
  {
    code: 'hnd1',
    regionCode: 'ap-northeast-1',
    location: 'Tokyo, Jepang',
    role: 'Asia-Pacific Failover Node',
    baseLatency: 74,
    cpuLoad: 29,
    memoryUsage: 41,
    status: 'operational',
  },
  {
    code: 'fra1',
    regionCode: 'eu-central-1',
    location: 'Frankfurt, Jerman',
    role: 'Telemetry Collector Node',
    baseLatency: 162,
    cpuLoad: 67,
    memoryUsage: 71,
    status: 'degraded',
  },
  {
    code: 'iad1',
    regionCode: 'us-east-1',
    location: 'Virginia, Amerika Serikat',
    role: 'Core Build & Git Webhook',
    baseLatency: 215,
    cpuLoad: 38,
    memoryUsage: 52,
    status: 'operational',
  },
];

export const uptimeServices = [
  {
    name: 'Vercel Edge Routing & TLS',
    uptimePercent: '99.99%',
    status: 'operational',
    // 30 hari terakhir: 'ok' | 'warn' | 'down'
    history: [
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
    ],
  },
  {
    name: 'Distributed KV State Cluster',
    uptimePercent: '99.96%',
    status: 'operational',
    history: [
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'warn', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
    ],
  },
  {
    name: 'Serverless Compute Worker Pool',
    uptimePercent: '99.94%',
    status: 'operational',
    history: [
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'warn', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
    ],
  },
  {
    name: 'Log & Telemetry Stream (eu-central-1)',
    uptimePercent: '99.84%',
    status: 'degraded',
    history: [
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'warn', 'ok', 'ok',
      'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'warn', 'warn',
    ],
  },
];

export const incidentLogs = [
  {
    id: 'INC-2026-1206',
    date: 'Hari ini, 14:20 WIB',
    title: 'Peningkatan antrean indeksasi log di node eu-central-1',
    severity: 'Degradasi Ringan',
    status: 'Pemantauan Aktif',
    description:
      'Terjadi lonjakan trafik telemetri batch dari klaster Eropa yang meningkatkan latensi tulis hingga ~68 ms. Layanan utama pengguna di Asia Tenggara (cgk1 & sin1) sama sekali tidak terdampak.',
  },
  {
    id: 'INC-2026-1128',
    date: '8 hari lalu',
    title: 'Pemeliharaan terjadwal sertifikat TLS 1.3 & rotasi kunci Edge',
    severity: 'Pemeliharaan',
    status: 'Selesai',
    description:
      'Pembaruan sertifikat otomatis berhasil didistribusikan ke seluruh Point of Presence (PoP) global dalam waktu 40 detik tanpa downtime (zero-downtime rolling update).',
  },
  {
    id: 'INC-2026-1119',
    date: '17 hari lalu',
    title: 'Failover otomatis replika penyimpanan pada zona ap-southeast-1b',
    severity: 'Terselesaikan',
    status: 'Selesai',
    description:
      'Algoritma konsensus Raft berhasil memindahkan leader partisi ke node sehat dalam 1,8 detik saat pembaruan kernel host berlangsung.',
  },
];

export const architectureLayers = [
  {
    id: 'client',
    step: '01',
    title: 'Client Layer (Modern SPA)',
    subtitle: 'React 18 + Vite + Tailwind CSS',
    summary:
      'Antarmuka pengguna berbasis komponen yang dirender secara reaktif di peramban dengan dukungan navigasi instan tanpa muat ulang halaman penuh (Client-Side Routing).',
    specs: [
      'Bundel JS termodularisasi otomatis (Tree-shaking & Code Minification oleh Rollup/Vite)',
      'Desain Mobile-First responsif dari layar 360px hingga monitor ultrawide',
      'State lokal terstruktur sehingga mandiri dan bebas ketergantungan kunci API pihak ketiga',
    ],
    cloudConcept: 'Thin-Client Execution & Edge Caching Offload',
  },
  {
    id: 'cicd',
    step: '02',
    title: 'CI/CD Pipeline Otomatis',
    subtitle: 'GitHub Repository → Vercel Build Container',
    summary:
      'Setiap perintah git push ke repositori GitHub memicu webhook otomatis yang menjalankan lingkungan kontainer terisolasi untuk membangun aset produksi.',
    specs: [
      'Menjalankan verifikasi npm install & npm run build di lingkungan Linux bersih',
      'Menghasilkan Preview Deployment unik untuk setiap Pull Request / cabang fitur',
      'Atomic Deployment: versi lama tetap melayani pengguna sampai versi baru 100% siap',
    ],
    cloudConcept: 'Immutable Infrastructure & Continuous Delivery',
  },
  {
    id: 'edge',
    step: '03',
    title: 'Global Anycast Edge CDN',
    subtitle: 'Distribusi Multi-Region & SPA Rewrite',
    summary:
      'Hasil kompilasi statis di folder dist/ direplikasi ke puluhan node Point of Presence (PoP) global agar pengguna dilayani oleh server yang paling dekat secara geografis.',
    specs: [
      'Routing BGP Anycast mengarahkan pengguna Indonesia ke PoP Jakarta/Singapura (< 25 ms)',
      'Aturan vercel.json mengarahkan seluruh rute (/anggota, /arsitektur) ke index.html',
      'Kompresi Brotli otomatis & enkripsi penuh HTTPS / HTTP/3 sejak hari pertama',
    ],
    cloudConcept: 'Geo-Distributed Content Delivery & Fault Tolerance',
  },
  {
    id: 'observability',
    step: '04',
    title: 'Simulasi Telemetri & Konsensus',
    subtitle: 'Pemodelan Sistem Terdistribusi',
    summary:
      'Merepresentasikan pola arsitektur mikroservis awan modern: pemantauan kesehatan node, replikasi state berbasis kuorum, dan mekanisme failover lintas region.',
    specs: [
      'Visualisasi SLA Uptime 30 hari & klasifikasi status operasional vs degradasi parsial',
      'Simulasi pengujian Round-Trip Time (RTT) ke 5 pusat data internasional',
      'Katalog layanan terdistribusi dengan filter kategori instan',
    ],
    cloudConcept: 'High Availability, Observability & Graceful Degradation',
  },
];
