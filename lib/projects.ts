export type ProjectCategory =
  | "Web Apps"
  | "Internal Systems"
  | "APIs"
  | "Mobile Apps";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export interface TechStackGroups {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  infrastructure?: string[];
  tools?: string[];
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  status?: LocalizedText;
  description: LocalizedText;
  fullDescription: LocalizedText;
  backgroundAndProblem: LocalizedText;
  objectives: LocalizedList;
  thumbnail: string;
  thumbnailFit?: "cover" | "contain";
  gallery?: string[];
  technologies: string[];
  techStack: TechStackGroups;
  features: LocalizedList;
  architecture: LocalizedText;
  role?: LocalizedText;
  challenges?: LocalizedList;
  solutions?: LocalizedList;
  accent: string;
  githubUrl?: string;
  liveUrl?: string;
  documentationUrl?: string;
  featured?: boolean;
}

export const projectsList: Project[] = [
  {
    id: "nexpos",
    number: "01",
    title: "NexPOS — Offline-First Cloud POS & UMKM Retail Suite",
    category: "Internal Systems",
    status: {
      id: "Offline-First Cloud POS (25 Modul)",
      en: "Offline-First Cloud POS (25 Modules)",
    },
    description: {
      id: "Aplikasi kasir (Point of Sale) cloud offline-first untuk UMKM, coffee shop, dan ritel multi-outlet dengan Laravel 13 API, React 19 Vite PWA (Dexie IndexedDB), kalkulator Rupiah integer server-authoritative, dan RBAC 6 peran.",
      en: "Offline-first cloud Point of Sale (POS) suite for SMEs, coffee shops, and multi-outlet retail built with a Laravel 13 API, React 19 Vite PWA (Dexie IndexedDB), server-authoritative integer IDR accounting, and 6-role RBAC.",
    },
    fullDescription: {
      id: "NexPOS adalah sistem Point of Sale (POS) dan operasional ritel berbasis cloud yang dirancang khusus untuk UMKM, coffee shop, kedai F&B counter-service, serta bisnis multi-outlet di Indonesia. Dibangun dengan arsitektur Modular Monolith — menggabungkan backend Laravel 13 REST API (/api/v1, PHP 8.3/8.4) dan frontend React 19 + TypeScript + Vite 8 PWA (Tailwind CSS v4, shadcn/ui, Zustand, TanStack Query, Dexie IndexedDB, Workbox) di atas basis data relasional MySQL 8 InnoDB. Mencakup 25 modul terstruktur dari MVP kasir cepat, buku besar stok append-only, manajemen shift & selisih kas, ringkasan omzet/estimasi laba & produk terlaris harian, sinkronisasi transaksi offline beridempotensi UUIDv7, hingga kontrol multi-outlet dengan sistem desain Warm Ledger & Precision Counter terverifikasi WCAG 2.2 AA.",
      en: "NexPOS is a cloud-based Point of Sale (POS) and retail operations suite tailored for Indonesian SMEs, coffee shops, counter-service F&B outlets, and growing multi-branch businesses. Engineered as a pragmatic Modular Monolith combining a Laravel 13 REST API (/api/v1, PHP 8.3/8.4) and a mobile-first React 19 + TypeScript + Vite 8 PWA (Tailwind CSS v4, shadcn/ui, Zustand, TanStack Query, Dexie IndexedDB, Workbox) backed by MySQL 8 InnoDB. Encompasses 25 structured modules spanning rapid checkout, append-only inventory ledgers, shift cash-drawer reconciliation, live daily net sales/profit & top-product analytics, idempotent UUIDv7 offline synchronization, and multi-outlet governance using the WCAG 2.2 AA Warm Ledger & Precision Counter design system.",
    },
    backgroundAndProblem: {
      id: "Operasional kasir UMKM dan kedai F&B di lapangan kerap terhambat oleh antrean panjang, koneksi internet gerai yang terputus di jam sibuk, selisih stok maupun laci kas yang sulit diaudit, galat pembulatan nominal Rupiah, serta risiko kecurangan internal (void, refund, atau diskon tidak sah) pada perangkat kasir bersama.",
      en: "SME retail and coffee shop counters frequently face slow checkout flows, intermittent store connectivity during peak hours, unaudited stock and cash-drawer discrepancies, floating-point currency rounding drift, and internal fraud risks (unauthorized voids, refunds, or excessive discounts) on shared POS devices.",
    },
    objectives: {
      id: [
        "Menghadirkan alur kasir mobile-first yang cepat dan konsisten lintas smartphone, tablet kasir, dan desktop dengan visibilitas penjualan bersih, estimasi laba, tren 7 hari, serta produk terlaris secara real-time.",
        "Menjamin integritas finansial dan inventori mutlak menggunakan nominal Rupiah bilangan bulat penuh (BIGINT), persentase basis points (INT UNSIGNED), kalkulasi server-authoritative, serta buku besar append-only dengan row locking InnoDB.",
        "Memastikan ketahanan operasional saat offline melalui outbox Dexie IndexedDB, idempotensi UUIDv7, RBAC 6 peran dengan persetujuan PIN Supervisor 6 digit, dan isolasi multi-tenant 4 lapis.",
      ],
      en: [
        "Deliver a fast mobile-first checkout and operational dashboard across smartphones, cashier tablets, and desktops surfacing live net sales, estimated profit, 7-day trends, and best-selling items.",
        "Guarantee strict financial and inventory integrity using full-Rupiah BIGINT integers, basis-point percentages (INT UNSIGNED), server-authoritative totals, and append-only InnoDB row-locked ledgers.",
        "Ensure offline continuity via a Dexie IndexedDB sync outbox, UUIDv7 idempotency, 6-role RBAC with 6-digit Supervisor PIN overrides, and 4-layer multi-tenant isolation.",
      ],
    },
    thumbnail: "/nexpos.png",
    thumbnailFit: "contain",
    gallery: ["/nexpos.png"],
    technologies: [
      "React 19",
      "TypeScript",
      "Laravel 13",
      "PHP 8.4",
      "MySQL 8",
      "Tailwind CSS v4",
      "Vite 8",
      "shadcn/ui",
      "Zustand",
      "TanStack Query",
      "Dexie / IndexedDB",
      "REST API",
      "Docker",
      "PHPUnit 12",
      "Vitest",
      "Playwright",
    ],
    techStack: {
      frontend: [
        "React 19",
        "TypeScript (Strict)",
        "Vite 8 PWA",
        "Tailwind CSS v4",
        "shadcn/ui (Radix UI)",
        "Zustand (UI & Active Cart)",
        "TanStack Query",
        "Dexie / IndexedDB (Offline Outbox)",
        "Workbox Service Worker",
      ],
      backend: [
        "Laravel 13 (PHP 8.3/8.4)",
        "Modular Monolith REST API (/api/v1)",
        "Laravel Sanctum SPA Cookie Auth",
        "Server-Authoritative TransactionCalculator",
        "6-Role RBAC Policies + Argon2id PIN Override",
      ],
      database: [
        "MySQL 8 (InnoDB ACID + Row Locking)",
        "Full-Rupiah BIGINT & Basis Points Schema",
        "Append-Only Financial, Stock & Audit Ledgers",
        "UUIDv7 Sync Outbox & Idempotency Index",
      ],
      infrastructure: [
        "Docker Compose (MySQL 8 Dev & Test DB)",
        "4-Layer Multi-Tenant & Outlet Isolation",
        "PWA App Shell Caching + Delta Sync",
      ],
      tools: [
        "PHPUnit 12 (MySQL 8 Integration Suite)",
        "Vitest + React Testing Library + fake-indexeddb",
        "Playwright E2E (3 Breakpoints × Light/Dark)",
        "Laravel Pint & Oxlint",
      ],
    },
    features: {
      id: [
        "Dashboard ringkasan harian real-time: Penjualan Bersih, jumlah transaksi, rata-rata keranjang, estimasi laba, komposisi metode pembayaran, tren 7 hari terakhir, dan produk terlaris",
        "PWA offline-first berbasis Dexie IndexedDB & Workbox dengan indikator antrean sinkronisasi ('1 transaksi menunggu sinkronisasi') dan tombol sinkronisasi instan serta deteksi konflik",
        "Mesin kalkulasi finansial server-authoritative (TransactionCalculator) dalam integer Rupiah penuh (BIGINT) mendukung diskon item/order, service charge, PPN inklusif/eksklusif (basis points), pembulatan IDR, dan split payment",
        "Manajemen shift & rekonsiliasi kas laci (buka/tutup shift, kas masuk/keluar, selisih kas aktual) serta kontrol akses RBAC 6 peran dengan persetujuan PIN Supervisor 6 digit (Argon2id + lockout 15 menit)",
        "Buku besar stok append-only (stock_movements) berbasis InnoDB SELECT ... FOR UPDATE untuk penjualan, void/refund, penyesuaian, stock opname, purchase order supplier, dan transfer stok antar-outlet",
        "Isolasi keamanan multi-tenant 4 lapis (TenantContext, Eloquent Global Scope, OutletGuard via X-Outlet-Id, dan tenant-scoped validation) plus Sanctum SPA HttpOnly cookie",
        "Sistem desain Warm Ledger & Precision Counter terverifikasi WCAG 2.2 AA (Mode Terang #F7F6F2 untuk toko terang & Mode Gelap #121417 untuk shift malam) dengan navigasi mobile-first",
      ],
      en: [
        "Live daily operations dashboard surfacing Net Sales, transaction count, average ticket, estimated profit, payment-method composition, 7-day sales trend, and top-selling items",
        "Offline-first PWA powered by Dexie IndexedDB & Workbox with a persistent sync queue banner, one-tap synchronization, and server-side conflict quarantine",
        "Server-authoritative TransactionCalculator using full-Rupiah BIGINT math for item/order discounts, service charges, inclusive/exclusive PPN (basis points), IDR rounding, and split payments",
        "Shift & cash-drawer reconciliation (open/close shift, petty cash movements, variance tracking) backed by 6-role RBAC and 6-digit Supervisor PIN approval (Argon2id + 5-attempt lockout)",
        "Append-only stock ledger (stock_movements) with InnoDB SELECT ... FOR UPDATE locking across sales, voids/refunds, adjustments, stock opname, supplier POs, and inter-outlet transfers",
        "4-layer multi-tenant isolation (TenantContext, Eloquent Global Scope, X-Outlet-Id OutletGuard, tenant-scoped rules) paired with Sanctum SPA HttpOnly cookie auth",
        "WCAG 2.2 AA Warm Ledger & Precision Counter design system (anti-glare #F7F6F2 Light Mode & #121417 night-shift Dark Mode) tailored for smartphone, tablet, and desktop counters",
      ],
    },
    architecture: {
      id: "Dibangun sebagai Modular Monolith pragmatis agar seluruh mutasi transaksi, pembayaran, pemotongan stok, dan kas shift dieksekusi secara atomik dalam satu DB::transaction() MySQL 8 InnoDB dengan row locking. Backend Laravel 13 memisahkan 8 domain inti (Auth, Catalog, Inventory, Sales, Shifts, Sync, Reports, Audit) di balik Thin REST Controllers (/api/v1) yang dilindungi Sanctum SPA Cookie, ResolveTenant, ResolveOutlet (X-Outlet-Id), dan Idempotency-Key. Di sisi klien, React 19 + Vite 8 PWA memadukan Zustand (keranjang aktif), TanStack Query (server state), Dexie IndexedDB (cache katalog & outbox transaksi offline ber-UUIDv7), serta Workbox Service Worker.",
      en: "Architected as a pragmatic Modular Monolith so checkout creation, payment capture, inventory deduction, and shift cash updates execute atomically inside a single MySQL 8 InnoDB DB::transaction() with row locking. The Laravel 13 backend organizes 8 core domains (Auth, Catalog, Inventory, Sales, Shifts, Sync, Reports, Audit) behind thin /api/v1 controllers guarded by Sanctum SPA cookies, ResolveTenant, ResolveOutlet (X-Outlet-Id), and Idempotency-Key checks. On the client, the React 19 + Vite 8 PWA combines Zustand (active cart), TanStack Query (online state), Dexie IndexedDB (catalog cache & UUIDv7 offline outbox), and Workbox Service Worker caching.",
    },
    role: {
      id: "Full-Stack Software Architect & Product Engineer — menyusun spesifikasi PRD v2.0 (25 modul P0–P2), sistem desain Warm Ledger WCAG 2.2 AA, arsitektur Modular Monolith Laravel 13 + React 19 PWA, skema database multi-tenant MySQL 8, kontrak API /api/v1, model ancaman keamanan 4 lapis, serta rencana pengujian PHPUnit, Vitest, dan Playwright E2E.",
      en: "Full-Stack Software Architect & Product Engineer — authored the 25-module PRD v2.0 specification, WCAG 2.2 AA Warm Ledger design system, Laravel 13 + React 19 PWA Modular Monolith architecture, multi-tenant MySQL 8 schema, /api/v1 REST contract, 4-layer security model, and PHPUnit/Vitest/Playwright verification strategy.",
    },
    challenges: {
      id: [
        "Menjaga konsistensi stok dan presisi perhitungan Rupiah (diskon, PPN inklusif/eksklusif, pembulatan, split payment) pada transaksi bersamaan tanpa galat floating-point maupun race condition.",
        "Mendukung transaksi kasir saat gerai kehilangan koneksi internet tanpa menyebabkan duplikasi omzet, pemotongan stok ganda, atau manipulasi harga dari sisi klien.",
        "Mengamankan data lintas tenant sekaligus memudahkan pergantian kasir cepat di satu tablet kasir bersama tanpa kebocoran sesi.",
      ],
      en: [
        "Maintaining stock consistency and exact IDR financial precision across discounts, inclusive/exclusive PPN, rounding, and split payments under concurrent checkouts without floating-point drift.",
        "Supporting uninterrupted offline cashier sales without duplicate revenue, double stock deductions, or client-side price tampering during sync.",
        "Enforcing strict multi-tenant data boundaries while allowing fast cashier handoffs on shared counter tablets without session hijacking.",
      ],
    },
    solutions: {
      id: [
        "Mewajibkan seluruh kolom uang memakai BIGINT Rupiah penuh dan tarif persentase dalam basis points (INT UNSIGNED), memusatkan kalkulasi pada TransactionCalculator di server, serta mengunci baris stok via InnoDB SELECT ... FOR UPDATE.",
        "Menyematkan UUIDv7 client_uuid dengan indeks UNIQUE(tenant_id, client_uuid), header Idempotency-Key pada tabel sync_batches, validasi riwayat harga server (product_price_histories), dan mekanisme karantina konflik sinkronisasi.",
        "Menerapkan isolasi tenant 4 lapis, autentikasi Laravel Sanctum SPA cookie (HttpOnly/SameSite=Lax) tanpa token di localStorage, serta pergantian kasir via PIN 6 digit Argon2id lengkap dengan pembatasan percobaan dan auto-lock.",
      ],
      en: [
        "Standardized all monetary fields on full-Rupiah BIGINT integers and rates on basis points (INT UNSIGNED), centralized pricing in a server-authoritative TransactionCalculator, and enforced InnoDB SELECT ... FOR UPDATE stock locks.",
        "Paired client-generated UUIDv7 keys with UNIQUE(tenant_id, client_uuid), Idempotency-Key tracking in sync_batches, server-side product_price_histories validation, and quarantined conflict review.",
        "Implemented 4-layer tenant isolation, Sanctum SPA HttpOnly cookie auth (zero localStorage bearer tokens), and Argon2id 6-digit PIN cashier switching with brute-force lockouts and auto-lock.",
      ],
    },
    accent: "from-emerald-500 via-teal-500 to-green-600",
    githubUrl: "https://github.com/nabilrobbani84-debug/nexpos",
    documentationUrl: "https://github.com/nabilrobbani84-debug/nexpos/blob/main/PRD.md",
    featured: true,
  },
  {
    id: "bioverse-ai",
    number: "02",
    title: "BIOVERSE AI — 3D Human Anatomy & Ergonomics Lab",
    category: "Web Apps",
    status: {
      id: "9-Module 3D Scientific Lab",
      en: "9-Module 3D Scientific Lab",
    },
    description: {
      id: "Laboratorium eksplorasi anatomi manusia 3D, ergonomi kerja, dan pergerakan harian berbasis dataset BodyParts3D 4.0 (2.234 mesh, 3.432 konsep FMA, 15 sistem organ) dengan asisten bilingual AI Luna.",
      en: "Interactive 3D human anatomy, workstation ergonomics, and movement laboratory built on BodyParts3D 4.0 (2,234 meshes, 3,432 FMA concepts, 15 systems) with the bilingual Luna Atlas Assistant.",
    },
    fullDescription: {
      id: "Platform laboratorium edukasi interaktif 3D untuk eksplorasi anatomi manusia, ergonomi ruang kerja, dan simulasi aktivitas harian yang dibangun di atas dataset referensi BodyParts3D 4.0 (2.234 source mesh, 3.432 konsep Foundational Model of Anatomy / FMA, dan 15 sistem anatomi dalam 15 chunk biner terkompresi .bin.gz). Aplikasi mengintegrasikan 9 modul laboratorium (Overview, Bio-digital Twin, Anatomy Explorer, Ergonomic Lab, Lifestyle Simulator, Stretch Studio, AI Luna, Health Insights, dan Settings) menggunakan React 19, TypeScript, Vite, Three.js / React Three Fiber, Zustand, dan Recharts, didukung backend Express 5 + Prisma ORM (PostgreSQL) yang mampu berjalan sepenuhnya mandiri tanpa ketergantungan API key eksternal.",
      en: "Educational interactive 3D human anatomy, workstation ergonomics, and everyday movement laboratory engineered around the BodyParts3D 4.0 reference dataset (2,234 source meshes, 3,432 Foundational Model of Anatomy / FMA concepts, and 15 anatomical systems streamed via 15 compressed .bin.gz binary chunks). Unites 9 specialized modules (Overview, Bio-digital Twin, Anatomy Explorer, Ergonomic Lab, Lifestyle Simulator, Stretch Studio, AI Luna, Health Insights, and Settings) built with React 19, TypeScript, Vite, Three.js / React Three Fiber, Zustand, and Recharts, paired with a standalone-capable Express 5 + Prisma ORM (PostgreSQL) backend.",
    },
    backgroundAndProblem: {
      id: "Materi anatomi medis maupun panduan ergonomi meja kerja umumnya disajikan melalui gambar 2D statis yang terpisah dari konteks postur dan kebiasaan harian, sementara banyak aplikasi berbasis AI mewajibkan unggah foto ke pihak ketiga atau API berbayar agar dapat berjalan.",
      en: "Human anatomy references and desk ergonomics guides are typically split across flat 2D diagrams disconnected from daily posture routines, while vision-assisted wellness tools often require paid external APIs or disk uploads to function.",
    },
    objectives: {
      id: [
        "Menyajikan 2.234 mesh dan 3.432 konsep FMA dari 15 sistem tubuh BodyParts3D 4.0 secara interaktif di browser dengan pencarian instan, isolasi organ, dan exploded view.",
        "Menghubungkan eksplorasi anatomi 3D langsung dengan evaluasi postur (Ergonomic Lab), simulasi rutinitas 24 jam (Lifestyle Simulator), dan panduan peregangan terukur (Stretch Studio).",
        "Menyediakan AI Luna Atlas Assistant bilingual (ID/EN) dan inspeksi pencahayaan foto meja kerja langsung di RAM (in-memory) tanpa wajib memakai API eksternal.",
      ],
      en: [
        "Render 2,234 meshes and 3,432 FMA concepts across all 15 BodyParts3D 4.0 anatomical systems interactively in the browser with instant search, isolation, and exploded views.",
        "Bridge 3D reference anatomy directly with sagittal posture analysis (Ergonomic Lab), 24-hour routine modeling (Lifestyle Simulator), and guided desk stretches (Stretch Studio).",
        "Deliver a standalone bilingual (EN/ID) Luna Atlas Assistant and an in-memory RAM workspace photo luminance/glare inspector with optional server-side LLM forwarding.",
      ],
    },
    thumbnail: "/bioverse-ai.jpg",
    thumbnailFit: "cover",
    gallery: ["/bioverse-ai.jpg"],
    technologies: [
      "React 19",
      "TypeScript",
      "Three.js / R3F",
      "Vite",
      "Drei",
      "Framer Motion",
      "Zustand",
      "Recharts",
      "Express 5",
      "Prisma ORM",
      "PostgreSQL",
      "Zod",
      "JWT + bcrypt",
      "Multer (In-Memory)",
    ],
    techStack: {
      frontend: [
        "React 19",
        "TypeScript",
        "Vite",
        "Three.js",
        "React Three Fiber",
        "Drei",
        "Framer Motion",
        "Zustand",
        "Recharts",
        "Scientific Graphite Design System CSS",
      ],
      backend: [
        "Node.js",
        "Express 5",
        "Multer (RAM Buffer Inspector)",
        "JWT + bcryptjs",
        "Helmet / CORS / Rate Limit",
        "Zod",
      ],
      database: [
        "PostgreSQL",
        "Prisma ORM",
        "BodyParts3D 4.0 Manifest (atlas.json)",
      ],
      infrastructure: [
        "15 Gzipped Binary Mesh Chunks (.bin.gz)",
        "Standalone Local Engine + Optional OpenAI/Ollama Proxy",
      ],
      tools: [
        "Atlas Integrity Validator (validate-atlas.mjs)",
        "Headless E2E Smoke Suite (9 Modules × 8 Viewports)",
      ],
    },
    features: {
      id: [
        "Anatomy Explorer 15 sistem organ (2.234 mesh, 3.432 FMA) dengan pencarian keyboard ('/'), double-click focus, isolate, hide/restore, dan exploded layout",
        "Bio-digital Twin full-height dengan toggle siluet tubuh translusen, sapuan aksial (axial sweep), dan preset fokus sistem vital",
        "Ergonomic Lab dengan garis panduan sagital (plumb guide), preset meja kerja, FMA inspector, dan panel komparasi postur berdampingan",
        "Stretch Studio (timer 5 latihan peregangan meja kerja dengan sorotan otot & tendon 3D) dan Lifestyle Simulator 24 jam",
        "AI Luna Bilingual Assistant (ID/EN) yang mengkueri atlas.json secara langsung dilengkapi tautan lompat ke konsep FMA 3D",
        "Local Workspace Photo Inspector yang memproses foto meja kerja (≤5 MB) murni di RAM untuk mengukur luminansi & kontras silau tanpa menyimpan file ke disk",
        "Tema ganda terverifikasi WCAG AA (Dark Graphite Lab & Light Clinical Workspace), mode Reduced Motion, dan suite E2E otomatis pada 8 ukuran layar",
      ],
      en: [
        "15-system Anatomy Explorer (2,234 meshes, 3,432 FMA concepts) with keyboard search ('/'), double-click camera focus, isolate, hide/restore, and exploded view",
        "Full-height Bio-digital Twin featuring a translucent body shell toggle, pauseable axial sweep, and vital-system focus presets",
        "Ergonomic Lab with sagittal plumb line guides, workstation presets, FMA structure inspector, and side-by-side posture comparison",
        "Guided Stretch Studio countdown timer highlighting targeted 3D muscles & tendons alongside a 24-hour Lifestyle Simulator",
        "Bilingual (EN/ID) AI Luna Atlas Assistant querying atlas.json with one-click 3D FMA concept deep links",
        "Consent-gated in-memory Workspace Photo Inspector analyzing desk luminance and glare contrast strictly in RAM (never written to disk)",
        "WCAG AA verified Dark Graphite Lab & Light Clinical Workspace themes, Reduced Motion controls, and headless E2E tests across 8 viewports",
      ],
    },
    architecture: {
      id: "Frontend React 19 + TypeScript + Vite memuat manifest BodyParts3D 4.0 (atlas.json) dan melakukan streaming 15 berkas geometri biner terkompresi (body-0.bin.gz s/d body-14.bin.gz) ke scene Three.js / React Three Fiber dengan manajemen state Zustand. Backend Express 5 menangani autentikasi JWT + bcrypt, pengamanan Helmet/CORS/rate-limit, validasi Zod, serta menyediakan endpoint mandiri untuk Luna Atlas Assistant (/api/assistant/chat) dan pemrosesan piksel gambar di memori via Multer (/api/assistant/workspace), dengan skema Prisma ORM di atas PostgreSQL (User, LifestyleRecord, SimulationSession, WorkspaceAnalysis, StretchingHistory) serta opsi penerusan LLM sisi server.",
      en: "The React 19 + TypeScript + Vite client loads the BodyParts3D 4.0 manifest (atlas.json) and streams 15 gzipped binary geometry chunks (body-0..14.bin.gz) into a custom Three.js / React Three Fiber engine managed via Zustand. The Express 5 backend enforces JWT + bcrypt auth, Helmet/CORS/rate-limiting, and Zod validation while serving standalone endpoints for the Luna Atlas Assistant (/api/assistant/chat) and RAM-only Multer pixel luminance analysis (/api/assistant/workspace), backed by a PostgreSQL Prisma schema and optional server-side OpenAI/Ollama forwarding.",
    },
    role: {
      id: "Full-Stack & 3D Web Engineer — merancang pipeline biner BodyParts3D 4.0, membangun ke-9 modul interaktif React 19 + R3F beserta sistem desain Scientific Graphite WCAG AA, mengembangkan Express 5 API + AI Luna bilingual & inspektor foto RAM, skema Prisma PostgreSQL, serta skrip pengujian E2E otomatis.",
      en: "Full-Stack & 3D Web Engineer — architected the compressed BodyParts3D 4.0 binary streaming pipeline, built all 9 interactive React 19 + R3F modules and WCAG AA Scientific Graphite design system, engineered the Express 5 API with bilingual Luna & RAM photo analysis, modeled the Prisma PostgreSQL schema, and wrote the 8-viewport E2E verification suite.",
    },
    challenges: {
      id: [
        "Memuat dan merender ribuan struktur anatomi (2.234 mesh, 3.432 konsep FMA) di browser tanpa membebani memori awal atau menurunkan responsivitas picking 3D.",
        "Menyediakan asisten anatomi cerdas dan analisis ergonomi foto meja kerja yang tetap berfungsi penuh secara lokal tanpa bergantung pada API key eksternal serta menjaga privasi foto pengguna.",
      ],
      en: [
        "Streaming and picking across 2,234 anatomical meshes and 3,432 FMA concepts in WebGL without stalling initial page load or frame pacing.",
        "Delivering a responsive bilingual anatomy assistant and workspace photo analyzer that works 100% standalone without mandatory third-party AI keys while protecting user privacy.",
      ],
    },
    solutions: {
      id: [
        "Memecah geometri BodyParts3D 4.0 menjadi 15 chunk biner terkompresi (.bin.gz) dengan manifest terindeks (atlas.json), skrip validasi integritas (validate-atlas.mjs), serta kontrol isolate/layer per sistem.",
        "Membangun mesin pencocokan pengetahuan bilingual langsung di Express atas data FMA serta memproses buffer gambar unggahan murni di RAM (Multer memoryStorage) untuk menghitung luminansi dan kontras silau secara lokal.",
      ],
      en: [
        "Partitioned BodyParts3D 4.0 geometry into 15 gzipped binary chunks (.bin.gz) indexed by atlas.json with automated manifest verification (validate-atlas.mjs) and per-system layer isolation.",
        "Engineered a server-side bilingual FMA knowledge resolver on Express and processed uploaded desk photos strictly in RAM via Multer memoryStorage to compute real pixel luminance and glare metrics.",
      ],
    },
    accent: "from-teal-400 via-cyan-500 to-sky-600",
    githubUrl: "https://github.com/nabilrobbani84-debug/BIOVERSE-AI",
    documentationUrl: "https://github.com/nabilrobbani84-debug/BIOVERSE-AI#readme",
    featured: true,
  },
  {
    id: "physica-ai",
    number: "03",
    title: "PHYSICA AI — Virtual 3D Science Laboratory",
    category: "Web Apps",
    status: {
      id: "240 Hz RK4 3D Physics Lab",
      en: "240 Hz RK4 3D Physics Lab",
    },
    description: {
      id: "Laboratorium fisika virtual 3D interaktif dengan solver numerik 240 Hz RK4 pada 6 eksperimen sains, aset instrumen .glb modular, dan asisten ilmiah Express + Google Gemini API.",
      en: "Interactive 3D virtual physics laboratory powered by 240 Hz RK4 numerical solvers across 6 experiments, modular .glb lab equipment, and a contextual Express + Gemini AI tutor.",
    },
    fullDescription: {
      id: "Platform laboratorium sains virtual 3D full-stack yang dibangun menggunakan React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, Zustand, dan Tailwind CSS, dipadukan dengan backend asisten ilmiah berbasis Express dan Google Gemini API (dilengkapi fallback deterministik local-physics-engine). Menghadirkan 6 simulasi fisika presisi yang dihitung pada kernel numerik 240 Hz Runge-Kutta orde ke-4 (RK4) dan solver analitik langsung di dalam ruang laboratorium 3D lengkap dengan osiloskop, catu daya, meja eksperimen, layar telemetri real-time, serta mode kamera multi-sudut dan Walk mode.",
      en: "Interactive full-stack 3D physics laboratory engineered with React, TypeScript, Vite, Three.js, React Three Fiber, Drei, GSAP, Zustand, and Tailwind CSS alongside an Express + Google Gemini API scientific assistant backend (with a built-in deterministic local-physics-engine fallback). Runs 6 real-time experiments driven by a 240 Hz 4th-order Runge-Kutta (RK4) numerical kernel and analytical solvers inside an interactive 3D laboratory furnished with custom .glb instruments, live telemetry monitors, multi-angle camera rigs, and first-person Walk mode.",
    },
    backgroundAndProblem: {
      id: "Simulasi fisika edukatif di web sering terbatas pada kanvas 2D sederhana atau animasi pendekatan sudut kecil yang kurang akurat secara matematis, sementara integrasi asisten AI kerap mengekspos API key di sisi klien atau gagal total ketika kuota API tidak tersedia.",
      en: "Browser physics simulations are often restricted to flat 2D canvases or simplified approximations that drift over time, while AI-assisted learning tools frequently expose client-side API keys or break completely without external credentials.",
    },
    objectives: {
      id: [
        "Membangun kernel simulasi numerik 240 Hz RK4 dan solver analitik yang akurat untuk 6 domain eksperimen fisika klasik maupun optik di ruang 3D.",
        "Merancang pipeline aset instrumen laboratorium 3D berformat .glb (meja kerja, osiloskop, power supply, kabinet, panel dinding) menggunakan skrip Node & Blender 4.x Python.",
        "Menyediakan tutor sains kontekstual berbasis Express + Google Gemini API yang aman di sisi server sekaligus memiliki mesin analisis fisika lokal mandiri dan pengujian unit Vitest.",
      ],
      en: [
        "Implement a high-accuracy 240 Hz RK4 numerical kernel and analytical solvers covering 6 mechanics, electromagnetism, optics, and orbital experiments in 3D.",
        "Build a reproducible modular 3D .glb asset pipeline (workbench, oscilloscope, power supply, lab cabinet, wall panel) via Node and Blender 4.x Python scripts.",
        "Deliver a secure server-side Express + Google Gemini scientific tutor paired with a transparent deterministic local physics engine and Vitest conservation tests.",
      ],
    },
    thumbnail: "/laboratorium.png",
    thumbnailFit: "cover",
    gallery: ["/laboratorium.png"],
    technologies: [
      "React",
      "TypeScript",
      "Three.js / R3F",
      "Vite",
      "Drei",
      "GSAP",
      "Zustand",
      "Tailwind CSS",
      "Express",
      "Google Gemini API",
      "Blender / GLB Pipeline",
      "Zod",
      "Vitest",
    ],
    techStack: {
      frontend: [
        "React",
        "TypeScript",
        "Vite",
        "Three.js",
        "React Three Fiber",
        "Drei",
        "GSAP",
        "Zustand",
        "Tailwind CSS",
      ],
      backend: [
        "Node.js",
        "Express",
        "Google Gemini API Service",
        "Deterministic Local Physics Tutor",
        "Zod",
        "CORS",
      ],
      infrastructure: [
        "Modular Binary GLB Pipeline (5 Lab Models)",
        "Blender 4.x Python Generator (generate_lab_assets.py)",
        "Vercel Config",
      ],
      tools: [
        "240 Hz RK4 Numerical Kernel",
        "Vitest Physics & Conservation Suite",
      ],
    },
    features: {
      id: [
        "Nonlinear Pendulum: integrasi RK4 240 Hz θ″ = -(g/L) sin(θ) - c·θ′, komparasi periode eksak integral eliptik AGM vs T₀ = 2π√(L/g), serta grafik energi real-time",
        "Ballistic Projectile & Newtonian Gravitation: perbandingan lintasan vakum vs hambatan kuadratik udara serta dinamika orbit 2-benda RK4 (melingkar, elips, lepas)",
        "DC Electric Circuit Lab: rangkaian seri & paralel + LED (V = IR, P = VI), gelang warna resistor 4-pita EIA dinamis, sakelar 3D interaktif, dan peringatan arus lebih 35 mA",
        "Geometric Optics & Newton's Cradle: ray tracing lensa tipis + dispersi Cauchy 7 panjang gelombang pada prisma 60° (Snell & TIR), serta tumbukan 3–7 bola RK4",
        "Kamera multi-preset (Lab, Bench, Rig, Front, Top) beranimasi GSAP, mode eksplorasi jalan kaki (Walk mode), pencatatan eksperimen, dan grafik ilmiah langsung",
        "Asisten AI kontekstual di server Express (Google Gemini API + fallback otomatis local-physics-engine) tanpa mengekspos API key ke browser",
      ],
      en: [
        "Nonlinear Pendulum: 240 Hz RK4 integration of θ″ = -(g/L) sin(θ) - c·θ′, exact AGM elliptic-integral period vs small-angle T₀, and live energy telemetry",
        "Ballistic Projectile & Newtonian Gravitation: vacuum vs quadratic aerodynamic drag trajectories plus 2-body RK4 circular, elliptical, and escape orbits",
        "DC Electric Circuit Lab: series & parallel resistive + LED circuits, dynamic EIA 4-band resistor color rings, clickable 3D rocker switch, and 35 mA overcurrent alerts",
        "Geometric Optics & Newton's Cradle: thin-lens ray tracing + 7-wavelength Cauchy prism dispersion & Total Internal Reflection, plus 3–7 sphere restitution impulses",
        "GSAP-animated camera presets (Lab, Bench, Rig, Front, Top), first-person Walk mode, experiment session recording, and live scientific signal charts",
        "Contextual Express scientific assistant pairing server-side Google Gemini API verification with a deterministic local-physics-engine fallback",
      ],
    },
    architecture: {
      id: "Sisi klien memisahkan kernel simulasi fisika murni berkecepatan 240 Hz (src/simulation/) dari layer rendering 3D React Three Fiber (src/scene/) melalui store Zustand sehingga perhitungan persamaan diferensial RK4 tetap deterministik dan tidak terikat fluktuasi frame rate layar. Instrumen ruang lab dimuat dari 5 model biner .glb hasil pipeline terotomasi (scripts/generate-assets.mjs & blender/generate_lab_assets.py). Sisi server Express memvalidasi payload via Zod, menjaga GEMINI_API_KEY tetap privat di server dengan verifikasi model dinamis, dan otomatis beralih ke localPhysicsTutor.ts bila kunci API tidak disetel.",
      en: "Decouples a pure TypeScript 240 Hz physics simulation kernel (src/simulation/) from the React Three Fiber 3D scene graph (src/scene/) via Zustand state so RK4 differential equation stepping remains deterministic regardless of display refresh rates. Laboratory furniture and instruments load from 5 modular binary .glb models built by an automated Node and Blender 4.x Python pipeline. The Express backend validates payloads with Zod, keeps GEMINI_API_KEY strictly server-side with live model discovery, and falls back transparently to localPhysicsTutor.ts when offline or unconfigured.",
    },
    role: {
      id: "Full-Stack & 3D Simulation Engineer — mengimplementasikan ke-6 solver fisika RK4/analitik beserta pengujian akurasi Vitest, membangun ruang laboratorium 3D React Three Fiber & pipeline aset .glb/Blender, sistem kamera GSAP, serta backend Express + Gemini AI / Local Physics Tutor.",
      en: "Full-Stack & 3D Simulation Engineer — wrote all 6 RK4/analytical physics solvers and Vitest conservation tests, built the React Three Fiber 3D laboratory and Node/Blender .glb asset pipeline, engineered GSAP camera rigs, and implemented the Express + Gemini AI / Local Physics Tutor backend.",
    },
    challenges: {
      id: [
        "Menjaga akurasi kekekalan energi dan periode osilasi sudut besar tanpa drift numerik ketika frame rate browser berubah-ubah.",
        "Menggabungkan objek instrumen 3D ruang lab, monitor telemetri langsung, dan kontrol parameter interaktif tanpa membebani ukuran aset maupun keamanan kredensial AI.",
      ],
      en: [
        "Preserving energy conservation and large-angle oscillation period accuracy without numerical drift across variable browser frame rates.",
        "Combining multi-instrument 3D lab scenes, live signal monitors, and contextual AI guidance while keeping .glb assets lightweight and API keys private.",
      ],
    },
    solutions: {
      id: [
        "Menerapkan fixed-substep 240 Hz Runge-Kutta orde ke-4 (RK4) yang teruji unit test Vitest terhadap solusi analitik dan integral eliptik AGM.",
        "Membangun generator aset .glb prosedural kompak beserta skrip Blender 4.x, serta mengisolasi pemanggilan Gemini API di Express dengan fallback deterministik local-physics-engine.",
      ],
      en: [
        "Implemented a fixed-substep 240 Hz RK4 integrator verified by Vitest unit tests against analytical formulas and exact AGM elliptic integrals.",
        "Created a compact binary .glb generator paired with a Blender 4.x Python script, and isolated Gemini API calls on Express with an automatic local-physics-engine fallback.",
      ],
    },
    accent: "from-sky-500 via-cyan-500 to-blue-600",
    githubUrl: "https://github.com/nabilrobbani84-debug/physica",
    documentationUrl: "https://github.com/nabilrobbani84-debug/physica#readme",
    featured: true,
  },
  {
    id: "nur-islamic-digital-experience",
    number: "04",
    title: "NUR — Islamic Digital Experience",
    category: "Web Apps",
    status: {
      id: "Architecture & Database Foundation",
      en: "Architecture & Database Foundation",
    },
    description: {
      id: "Platform ibadah digital offline-first dengan pengalaman 3D immersive dan mesin perhitungan Islam lokal untuk waktu sholat, kiblat, kalender Hijriah, serta zakat.",
      en: "Offline-first digital worship platform with immersive 3D experiences and local Islamic calculations for prayer times, qibla, Hijri calendar, and zakat.",
    },
    fullDescription: {
      id: "NUR adalah rancangan platform ibadah digital yang memadukan pengalaman 3D immersive dengan akses PWA offline-first. Proyek ini ditujukan agar kebutuhan inti seperti waktu sholat, arah kiblat, kalender Hijriah, dan perhitungan zakat dapat dijalankan secara lokal tanpa ketergantungan API pihak ketiga. Fondasi yang terdokumentasi saat ini mencakup arsitektur Modular Monolith dan baseline database PostgreSQL 17 dengan Prisma ORM 7; pengembangan produk direncanakan dalam tujuh fase, dari fondasi dan pengalaman 3D hingga konten ibadah, offline, admin, dan kesiapan produksi.",
      en: "NUR is a planned digital worship platform combining immersive 3D experiences with an offline-first PWA. Its core calculations for prayer times, qibla, Hijri calendar, and zakat are designed to run locally without third-party APIs. The currently documented foundation covers a Modular Monolith architecture and a PostgreSQL 17 database baseline with Prisma ORM 7; product delivery is planned across seven phases, from foundations and 3D experiences through worship content, offline support, administration, and production readiness.",
    },
    backgroundAndProblem: {
      id: "Aplikasi ibadah sering bergantung pada koneksi internet dan API eksternal untuk informasi dasar, sehingga pengalaman pengguna dapat terganggu saat jaringan tidak stabil. NUR dirancang untuk memberi pengalaman ibadah digital yang lebih imersif, privat, dan tetap dapat digunakan secara offline.",
      en: "Worship applications often depend on internet connections and external APIs for basic information, which can interrupt use on unreliable networks. NUR is designed to provide a more immersive, private digital worship experience that remains usable offline.",
    },
    objectives: {
      id: [
        "Merancang perhitungan waktu sholat, kiblat, kalender Hijriah, dan zakat yang berjalan lokal tanpa API pihak ketiga.",
        "Menyatukan pengalaman 3D, konten Al-Qur'an dan audio, serta alur ibadah dalam PWA yang tetap dapat diakses offline.",
        "Menyiapkan fondasi Modular Monolith dengan NestJS, PostgreSQL 17, Prisma ORM 7, dan deployment Docker + Nginx yang dapat dikelola mandiri.",
      ],
      en: [
        "Design local prayer-time, qibla, Hijri calendar, and zakat calculations without third-party APIs.",
        "Unify 3D experiences, Quran and audio content, and worship flows in a PWA that remains accessible offline.",
        "Establish a self-hosted Modular Monolith foundation using NestJS, PostgreSQL 17, Prisma ORM 7, and Docker + Nginx deployment.",
      ],
    },
    thumbnail: "/masjid_luar.png",
    thumbnailFit: "cover",
    gallery: ["/masjid_luar.png", "/masjid_dalam.png"],
    technologies: [
      "React 19",
      "TypeScript",
      "Three.js / R3F",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
      "TanStack Query",
      "NestJS",
      "PostgreSQL 17",
      "Prisma ORM 7",
      "IndexedDB + Dexie",
      "Vite PWA",
      "Docker + Nginx",
    ],
    techStack: {
      frontend: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "TanStack Query"],
      backend: ["NestJS"],
      database: ["PostgreSQL 17", "Prisma ORM 7"],
      infrastructure: ["Vite PWA", "IndexedDB", "Dexie", "Docker", "Nginx (self-hosted)"],
      tools: ["Three.js", "React Three Fiber", "Drei"],
    },
    features: {
      id: [
        "Rancangan pengalaman 3D immersive menggunakan Three.js, React Three Fiber, dan Drei.",
        "Rancangan mesin perhitungan lokal untuk waktu sholat, arah kiblat, kalender Hijriah, dan zakat tanpa API pihak ketiga.",
        "Strategi offline-first melalui Vite PWA serta penyimpanan lokal IndexedDB dan Dexie.",
        "Baseline database PostgreSQL 17 dan Prisma ORM 7 sebagai dasar pengembangan data platform.",
        "Roadmap tujuh fase: fondasi, 3D, Al-Qur'an, audio, calculation engine, konten ibadah, lalu offline/admin/produksi.",
      ],
      en: [
        "Planned immersive 3D experience built with Three.js, React Three Fiber, and Drei.",
        "Planned local calculation engine for prayer times, qibla direction, Hijri calendar, and zakat without third-party APIs.",
        "Offline-first strategy through Vite PWA with IndexedDB and Dexie local storage.",
        "PostgreSQL 17 and Prisma ORM 7 database baseline supporting the platform's data model.",
        "Seven-phase roadmap: foundations, 3D, Quran, audio, calculation engine, worship content, then offline/admin/production.",
      ],
    },
    architecture: {
      id: "NUR dirancang sebagai Modular Monolith. Client React 19 + TypeScript dibangun menggunakan Vite dan Tailwind CSS, dengan Three.js / React Three Fiber untuk visual 3D, Framer Motion untuk animasi, serta Zustand dan TanStack Query untuk state. Backend NestJS direncanakan menggunakan PostgreSQL 17 melalui Prisma ORM 7. Lapisan PWA menyimpan data offline pada IndexedDB melalui Dexie, sementara Docker dan Nginx disiapkan untuk deployment self-hosted.",
      en: "NUR is designed as a Modular Monolith. Its React 19 + TypeScript client uses Vite and Tailwind CSS, Three.js / React Three Fiber for 3D visuals, Framer Motion for animation, and Zustand plus TanStack Query for state. A NestJS backend is planned with PostgreSQL 17 through Prisma ORM 7. The PWA layer stores offline data in IndexedDB through Dexie, while Docker and Nginx are prepared for self-hosted deployment.",
    },
    role: {
      id: "System Architect & Full-Stack Developer — menyusun arsitektur offline-first, pemilihan stack 3D dan PWA, serta fondasi data PostgreSQL + Prisma untuk roadmap produk.",
      en: "System Architect & Full-Stack Developer — defined the offline-first architecture, 3D and PWA stack, and PostgreSQL + Prisma data foundation for the product roadmap.",
    },
    challenges: {
      id: [
        "Menjaga perhitungan ibadah yang penting tetap tersedia dan konsisten ketika perangkat tidak memiliki koneksi internet.",
        "Menyeimbangkan pengalaman 3D yang imersif dengan ukuran aplikasi, performa perangkat, dan kebutuhan cache offline PWA.",
      ],
      en: [
        "Keeping essential worship calculations available and consistent when a device has no internet connection.",
        "Balancing an immersive 3D experience with application size, device performance, and PWA offline cache requirements.",
      ],
    },
    solutions: {
      id: [
        "Mengarahkan calculation engine agar berjalan lokal dan menempatkan data offline pada IndexedDB melalui Dexie, sehingga fungsi inti tidak mengandalkan API pihak ketiga.",
        "Membagi pengembangan dalam fase terukur dan menyiapkan Modular Monolith agar pengalaman 3D, konten, data, dan administrasi dapat berkembang secara terarah.",
      ],
      en: [
        "Direct the calculation engine to run locally and persist offline data in IndexedDB through Dexie, so core functionality does not rely on third-party APIs.",
        "Stage delivery through measurable phases and use a Modular Monolith so 3D experiences, content, data, and administration can evolve coherently.",
      ],
    },
    accent: "from-emerald-500 via-teal-400 to-amber-400",
    githubUrl: "https://github.com/nabilrobbani84-debug/Islamic-Digital-Experience",
    liveUrl: "https://nur-islamic-experience.web.app/",
    documentationUrl: "https://github.com/nabilrobbani84-debug/Islamic-Digital-Experience#readme",
    featured: true,
  },
  {
    id: "staffora-spatial",
    number: "05",
    title: "Staffora Spatial — 3D Workforce Explorer",
    category: "Internal Systems",
    status: {
      id: "Full-Stack Monorepo",
      en: "Full-Stack Monorepo",
    },
    description: {
      id: "Platform enterprise HR tech & spatial workforce intelligence dengan Digital Twin 3D tiga lantai, sinkronisasi real-time Socket.IO, dan RBAC enam peran.",
      en: "Enterprise HR tech & spatial workforce intelligence platform featuring a 3-floor 3D Digital Twin, live Socket.IO sync, and six-role RBAC.",
    },
    fullDescription: {
      id: "Platform Enterprise HR Tech & Spatial Workforce Intelligence full-stack untuk alokasi sumber daya dan perencanaan kapasitas tim, dibangun sebagai monorepo pnpm (paket web, api, dan shared) dengan TypeScript end-to-end. Inti aplikasi adalah Digital Twin 3D ruang kerja (cutaway gedung 3 lantai, konstelasi orbital, tampilan tabel & 2D map) yang dirender dengan Three.js melalui React Three Fiber, Drei, dan efek postprocessing — lengkap dengan rotasi 360°, zoom, serta inspeksi tiap avatar dan ruangan secara real-time.",
      en: "Full-stack Enterprise HR Tech & Spatial Workforce Intelligence platform for resource allocation and capacity planning, built as a pnpm monorepo (web, api, and shared packages) with end-to-end TypeScript. Its core is a 3D workspace Digital Twin (3-floor HQ cutaway, orbital constellation, table & 2D-map views) rendered with Three.js via React Three Fiber, Drei, and postprocessing effects — featuring 360° rotation, zoom, and real-time per-avatar and per-room inspection.",
    },
    backgroundAndProblem: {
      id: "Perencanaan kapasitas dan pemetaan alokasi SDM pada organisasi multi-departemen umumnya terjebak pada tabel statis sehingga manajer sulit memantau okupansi ruang kerja, beban tiap individu, serta kebutuhan alokasi lintas tim secara visual dan real-time.",
      en: "Workforce capacity planning and cross-department resource allocation typically rely on static spreadsheets, making it difficult for managers to inspect workspace occupancy, individual load, and team availability in real time.",
    },
    objectives: {
      id: [
        "Menghadirkan visualisasi spasial 3D ruang kerja multi-lantai yang interaktif dan dapat diinspeksi hingga level individu serta ruangan.",
        "Menyatukan manajemen alokasi tim, kontrol akses berbasis enam peran (RBAC), dan kueri data workforce langsung ke PostgreSQL.",
        "Menjamin keandalan produksi melalui arsitektur monorepo TypeScript end-to-end, pengujian otomatis, dan containerisasi Docker Compose + Nginx.",
      ],
      en: [
        "Deliver an interactive multi-floor 3D spatial Digital Twin inspectable down to individual avatars and workspace rooms.",
        "Unify team allocation workflows, six-tier Role-Based Access Control (RBAC), and live PostgreSQL workforce queries.",
        "Ensure production reliability through an end-to-end TypeScript monorepo, automated tests, and Docker Compose behind Nginx.",
      ],
    },
    thumbnail: "/staffora-spatial.png",
    thumbnailFit: "cover",
    gallery: ["/staffora-spatial.png"],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Three.js / R3F",
      "Drei",
      "Tailwind CSS v4",
      "Radix UI",
      "GSAP",
      "Motion",
      "Zustand",
      "TanStack Query",
      "React Router",
      "React Hook Form",
      "Zod",
      "Recharts",
      "jsPDF",
      "Express",
      "Prisma ORM",
      "PostgreSQL",
      "Socket.IO",
      "JWT + bcrypt",
      "OpenAPI / Swagger",
      "Vitest",
      "Docker + Nginx",
    ],
    techStack: {
      frontend: [
        "React 19",
        "TypeScript",
        "Vite",
        "Three.js / R3F",
        "Drei",
        "Tailwind CSS v4",
        "Radix UI",
        "GSAP / Motion",
        "Zustand",
        "TanStack Query",
        "Recharts",
        "jsPDF",
      ],
      backend: [
        "Express",
        "Prisma ORM",
        "Socket.IO",
        "JWT + bcrypt",
        "Helmet / CORS",
        "Pino Logger",
        "OpenAPI / Swagger",
      ],
      database: ["PostgreSQL"],
      infrastructure: ["pnpm Monorepo", "Docker Compose", "Nginx"],
      tools: [
        "Zod",
        "React Hook Form",
        "React Router",
        "Vitest",
        "Testing Library",
        "Supertest",
      ],
    },
    features: {
      id: [
        "Digital Twin 3D gedung 3 lantai (cutaway), konstelasi orbital, 2D map, dan tampilan tabel",
        "Rotasi kamera 360°, zoom, isolasi lantai, dan inspeksi detail avatar serta ruangan real-time",
        "Update data dan status ruang kerja secara langsung melalui Socket.IO",
        "RBAC 6 peran: Super Admin, HR Admin, Resource Manager, Project Manager, Department Manager, dan Employee",
        "AI Workforce Assistant yang menjalankan kueri langsung ke PostgreSQL (opsional Gemini/OpenAI)",
        "Grafik analitik Recharts, validasi form Zod, serta ekspor laporan PDF via jsPDF",
      ],
      en: [
        "3-floor HQ cutaway 3D Digital Twin alongside orbital constellation, 2D map, and table modes",
        "360° orbit camera, zoom, floor isolation, and real-time per-avatar and per-room inspection",
        "Live workspace state and allocation synchronization via Socket.IO",
        "Six-role RBAC: Super Admin, HR Admin, Resource Manager, Project Manager, Department Manager, and Employee",
        "AI Workforce Assistant running live queries against PostgreSQL (optional Gemini/OpenAI)",
        "Recharts analytics dashboards, Zod form validation, and jsPDF report exports",
      ],
    },
    architecture: {
      id: "Dibangun sebagai monorepo pnpm dengan tiga paket utama (web, api, shared) yang berbagi tipe dan kontrak validasi Zod secara end-to-end. Sisi web memanfaatkan React 19 + Vite, Three.js melalui React Three Fiber/Drei/postprocessing, Zustand untuk state spasial, dan TanStack Query untuk caching API. Sisi backend menggunakan Express + Prisma ORM di atas PostgreSQL dengan pengamanan Helmet, CORS, rate limiting, logging Pino, dokumentasi OpenAPI/Swagger, dan real-time Socket.IO — dijalankan via Docker Compose di balik reverse proxy Nginx.",
      en: "Engineered as a pnpm monorepo split into web, api, and shared packages sharing TypeScript types and Zod contracts end-to-end. The web package pairs React 19 + Vite with React Three Fiber/Drei/postprocessing, Zustand spatial state, and TanStack Query caching. The API runs Express + Prisma ORM over PostgreSQL hardened with Helmet, CORS, rate limiting, Pino structured logging, OpenAPI/Swagger docs, and Socket.IO — packaged with Docker Compose behind an Nginx reverse proxy.",
    },
    role: {
      id: "Full-Stack Developer — merancang struktur monorepo TypeScript, membangun viewport Digital Twin 3D interaktif, mengimplementasikan API Express + Prisma dengan 6 peran RBAC dan Socket.IO, serta menyusun pengujian Vitest/Supertest dan containerisasi Docker.",
      en: "Full-Stack Developer — designed the TypeScript monorepo architecture, engineered the interactive 3D Digital Twin views, built the Express + Prisma API with six-role RBAC and Socket.IO, and set up Vitest/Supertest suites and Docker packaging.",
    },
    challenges: {
      id: [
        "Menjaga framerate 3D tetap halus saat menampilkan 3 lantai gedung, ruangan, dan banyak avatar interaktif sekaligus.",
        "Menyelaraskan otorisasi 6 tingkat peran secara konsisten di antarmuka web, REST endpoint, dan event Socket.IO.",
      ],
      en: [
        "Maintaining responsive 3D frame pacing while rendering three building floors, rooms, and interactive avatars simultaneously.",
        "Enforcing consistent six-role permissions across frontend controls, REST endpoints, and live Socket.IO events.",
      ],
    },
    solutions: {
      id: [
        "Memisahkan state spasial di Zustand dari data server TanStack Query serta menyediakan mode tampilan alternatif (Orbital, 2D Map, Tabel).",
        "Menggunakan kontrak tipe dan skema Zod pada paket shared beserta middleware JWT + RBAC terpusat dan pengujian Supertest.",
      ],
      en: [
        "Decoupled spatial scene state in Zustand from server cache in TanStack Query while offering Floor Isolation, 2D Map, and Table modes.",
        "Centralized shared Zod/TypeScript contracts with unified JWT + RBAC middleware validated by Supertest integration tests.",
      ],
    },
    accent: "from-sky-500 via-blue-600 to-indigo-600",
    githubUrl: "https://github.com/nabilrobbani84-debug/staforra-spatial",
    documentationUrl: "https://github.com/nabilrobbani84-debug/staforra-spatial#readme",
    featured: true,
  },
  {
    id: "flowsphere-management-dashboard",
    number: "06",
    title: "FlowSphere Management Dashboard",
    category: "Internal Systems",
    status: {
      id: "Web Application",
      en: "Web Application",
    },
    description: {
      id: "Dashboard manajemen tim & proyek berbasis Angular 19 dengan papan Kanban, visualisasi Chart.js, aksen 3D Three.js, dan notifikasi EmailJS.",
      en: "Modern team & project management dashboard built with Angular 19, Chart.js analytics, Kanban task boards, Three.js accents, and EmailJS.",
    },
    fullDescription: {
      id: "Dashboard manajemen tim & proyek modern berbasis Angular 19. Menyajikan visualisasi data interaktif dengan Chart.js, papan tugas (kanban), analitik produktivitas, serta manajemen tim dan anggota. Dilengkapi elemen 3D dengan Three.js, animasi confetti, dan integrasi EmailJS untuk notifikasi instan (penugasan tugas, mention, dan persetujuan workflow). Ditata dengan Tailwind CSS, aksesibilitas yang diperhatikan, dan cakupan unit test yang komprehensif.",
      en: "Modern team & project management dashboard built with Angular 19. Delivers interactive data visualizations with Chart.js, Kanban task boards, productivity analytics, and member management. Features 3D elements powered by Three.js, confetti animations, and EmailJS integration for instant notifications (task assignments, mentions, workflow approvals). Styled with Tailwind CSS, strong accessibility, and comprehensive unit tests.",
    },
    backgroundAndProblem: {
      id: "Tim proyek membutuhkan satu pusat kendali untuk memantau progres papan tugas, melihat metrik produktivitas anggota, dan mengirim notifikasi persetujuan tanpa harus berpindah beberapa aplikasi terpisah.",
      en: "Project teams needed a unified dashboard to track Kanban deliverables, monitor productivity trends, and trigger approval notifications without jumping between separate tools.",
    },
    objectives: {
      id: [
        "Menyediakan papan Kanban interaktif yang terhubung langsung dengan analitik produktivitas tim.",
        "Mengotomatiskan notifikasi penugasan tugas, mention, dan persetujuan workflow melalui EmailJS.",
        "Mempertahankan kualitas antarmuka yang aksesibel dan terverifikasi lewat unit test Angular.",
      ],
      en: [
        "Provide an interactive Kanban workflow paired directly with live team productivity visualizations.",
        "Automate task assignment, mention, and workflow approval notifications through EmailJS.",
        "Deliver an accessible, responsive interface backed by structured Angular unit tests.",
      ],
    },
    thumbnail: "/flowsphere.svg",
    thumbnailFit: "cover",
    gallery: ["/flowsphere.svg"],
    technologies: [
      "Angular 19",
      "TypeScript",
      "Tailwind CSS",
      "Chart.js",
      "Three.js",
      "EmailJS",
    ],
    techStack: {
      frontend: ["Angular 19", "TypeScript", "Tailwind CSS", "Chart.js", "Three.js"],
      tools: ["EmailJS", "Unit Testing"],
    },
    features: {
      id: [
        "Papan tugas Kanban interaktif dengan pembaruan status cepat dan selebrasi confetti saat selesai",
        "Grafik analitik produktivitas dan KPI tim menggunakan Chart.js",
        "Manajemen anggota dan kolaborasi tim dalam satu dashboard terpusat",
        "Notifikasi email instan via EmailJS untuk penugasan tugas, mention, dan persetujuan workflow",
        "Elemen aksen 3D berbasis Three.js dan dukungan aksesibilitas antarmuka",
      ],
      en: [
        "Interactive Kanban task board with quick status updates and completion confetti feedback",
        "Team productivity analytics and KPI charts rendered with Chart.js",
        "Centralized team and member management modules",
        "Instant EmailJS notifications for task assignments, mentions, and workflow approvals",
        "Three.js 3D visual accents with accessible Tailwind CSS interface styling",
      ],
    },
    architecture: {
      id: "Dibangun dengan komponen terstruktur Angular 19 dan TypeScript, mengintegrasikan Chart.js untuk visualisasi metrik, Three.js untuk aksen grafis 3D, serta layanan EmailJS di sisi klien untuk pengiriman notifikasi event workflow secara real-time.",
      en: "Structured around modular Angular 19 components in TypeScript, integrating Chart.js for metrics rendering, Three.js for 3D visual accents, and EmailJS client triggers for instant workflow email notifications.",
    },
    role: {
      id: "Frontend Engineer — membangun modul Kanban, integrasi visualisasi Chart.js, pemicu notifikasi EmailJS, tata letak Tailwind CSS, serta unit test komponen.",
      en: "Frontend Engineer — implemented the Kanban workspace, Chart.js analytics, EmailJS workflow triggers, Tailwind CSS layout, and component unit tests.",
    },
    challenges: {
      id: [
        "Menjaga sinkronisasi angka KPI dan grafik produktivitas setiap kali status tugas berubah di papan Kanban.",
      ],
      en: [
        "Keeping KPI summaries and productivity charts synchronized whenever tasks move across Kanban columns.",
      ],
    },
    solutions: {
      id: [
        "Memusatkan state tugas dalam layanan Angular reaktif sehingga perubahan papan Kanban langsung memperbarui grafik Chart.js dan memicu event EmailJS secara konsisten.",
      ],
      en: [
        "Centralized task state in reactive Angular services so Kanban updates immediately recalculate Chart.js datasets and trigger EmailJS events reliably.",
      ],
    },
    accent: "from-sky-500 via-indigo-500 to-purple-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/Management_Dashboard",
    featured: true,
  },
  {
    id: "dukun-duplikat-kunci",
    number: "07",
    title: "Dukun Duplikat Kunci",
    category: "Web Apps",
    status: {
      id: "Business Web Platform",
      en: "Business Web Platform",
    },
    description: {
      id: "Platform bisnis jasa duplikat kunci 24 jam berbasis Next.js & TypeScript yang telah digunakan oleh UMKM Dukun Duplikat Kunci.",
      en: "24/7 professional key duplication platform built with Next.js and TypeScript, now used by the Dukun Duplikat Kunci small business.",
    },
    fullDescription: {
      id: "Platform bisnis digital modern untuk jasa duplikat kunci profesional yang telah diimplementasikan dan digunakan oleh UMKM Dukun Duplikat Kunci. Website dibangun menggunakan Next.js & TypeScript untuk performa optimal, menampilkan landing page dark navy & gold, sistem pemesanan terintegrasi WhatsApp, halaman detail layanan motor, mobil, rumah, dan brankas, serta layanan panggil 24 jam. Implementasinya mendukung kehadiran digital UMKM melalui website publik dan profil bisnis Google yang mengarahkan pelanggan ke layanan mereka.",
      en: "Modern digital business platform for professional key duplication services, implemented and used by the Dukun Duplikat Kunci small business. Built with Next.js and TypeScript, it features a dark navy and gold landing page, WhatsApp ordering, detailed motorcycle, car, home, and safe service pages, and 24/7 emergency dispatch. The implementation supports the business's public website and Google Business Profile presence, directing customers to its services.",
    },
    backgroundAndProblem: {
      id: "Pelanggan yang menghadapi keadaan darurat kunci mobil, motor, rumah, atau brankas memerlukan informasi layanan yang jelas dan jalur pemesanan teknisi 24 jam yang dapat diakses cepat langsung dari smartphone.",
      en: "Customers dealing with urgent car, motorcycle, home, or safe lockouts needed clear service information and rapid 24/7 technician dispatch straight from their phones.",
    },
    objectives: {
      id: [
        "Menghadirkan profil bisnis profesional dengan pemisahan halaman detail untuk setiap kategori layanan kunci.",
        "Mempercepat konversi pemesanan darurat 24 jam melalui integrasi langsung ke WhatsApp.",
        "Menyiapkan arsitektur frontend CDN Firebase Hosting dan backend Java Spring Boot berbasis Docker.",
      ],
      en: [
        "Establish a credible digital storefront with dedicated detail pages per locksmith service category.",
        "Streamline 24/7 emergency dispatch through one-tap WhatsApp ordering flows.",
        "Separate static CDN frontend delivery on Firebase Hosting from a Dockerized Java Spring Boot backend.",
      ],
    },
    thumbnail: "/duplikat-kunci.svg",
    thumbnailFit: "cover",
    gallery: ["/duplikat-kunci.svg", "/duplikat-kunci-umkm.svg"],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Java Spring Boot",
      "Docker",
      "Firebase Hosting",
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Java Spring Boot"],
      infrastructure: ["Docker", "Firebase Hosting"],
    },
    features: {
      id: [
        "Landing page responsif dengan tema dark navy & gold untuk identitas bisnis jasa profesional",
        "Halaman detail layanan terpisah untuk kunci motor, mobil, rumah, dan brankas",
        "Alur pemesanan dan layanan panggil darurat 24 jam terintegrasi WhatsApp",
        "Backend Java Spring Boot siap deploy menggunakan container Docker",
        "Distribusi frontend cepat melalui Firebase Hosting CDN",
      ],
      en: [
        "Responsive dark navy & gold landing page tailored to a professional locksmith brand",
        "Dedicated service detail pages covering motorcycle, car, home, and safe keys",
        "24/7 emergency callout and booking workflow integrated directly with WhatsApp",
        "Containerized Java Spring Boot backend packaged with Docker",
        "Fast global frontend delivery powered by Firebase Hosting",
      ],
    },
    architecture: {
      id: "Memisahkan layer presentasi Next.js + TypeScript + Tailwind CSS (di-deploy ke Firebase Hosting) dari layanan backend Java Spring Boot yang dikemas dalam container Docker agar mudah direplikasi dan di-deploy di berbagai environment.",
      en: "Decouples a Next.js, TypeScript, and Tailwind CSS storefront deployed to Firebase Hosting from a Docker-containerized Java Spring Boot backend for portable deployment.",
    },
    role: {
      id: "Full-Stack Developer — membangun landing page serta halaman layanan di Next.js, mengintegrasikan pemesanan WhatsApp, dan mengemas backend Java Spring Boot dengan Docker.",
      en: "Full-Stack Developer — built the Next.js storefront and service pages, wired WhatsApp dispatch flows, and containerized the Java Spring Boot backend.",
    },
    accent: "from-yellow-500 via-amber-400 to-orange-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/duplikat_kunci",
    liveUrl: "https://duplikatkunci.my.id/",
    featured: true,
  },
  {
    id: "ruqyah-syariyyah",
    number: "08",
    title: "Ruqyah Syar'iyyah",
    category: "Web Apps",
    status: {
      id: "Live Production",
      en: "Live Production",
    },
    description: {
      id: "Platform web digitalisasi klinik pengobatan Islami dengan reservasi WhatsApp Gateway, CMS admin Django, dan optimasi SEO lokal.",
      en: "Clinic web platform built with Django and PostgreSQL featuring WhatsApp Gateway reservations, admin CMS, and local SEO Structured Data.",
    },
    fullDescription: {
      id: "Platform web komprehensif untuk digitalisasi klinik pengobatan Islami. Fitur utama mencakup sistem reservasi terintegrasi WhatsApp Gateway, manajemen konten admin, dan optimasi SEO lokal menggunakan Structured Data untuk meningkatkan visibilitas bisnis di mesin pencari.",
      en: "Comprehensive web platform digitizing an Islamic therapy clinic. Core features include reservation bookings integrated with WhatsApp Gateway, admin content management, and local SEO optimization using Structured Data to boost search engine visibility.",
    },
    backgroundAndProblem: {
      id: "Klinik pengobatan membutuhkan kehadiran digital yang informatif, mudah ditemukan pasien di pencarian lokal, serta memiliki alur reservasi janji temu yang praktis.",
      en: "The clinic needed a trustworthy web presence discoverable in local search alongside an accessible appointment booking experience for patients.",
    },
    objectives: {
      id: [
        "Mempermudah proses reservasi pasien melalui integrasi WhatsApp Gateway.",
        "Memberikan panel admin bagi pengelola klinik untuk memperbarui informasi layanan secara mandiri.",
        "Meningkatkan keterbacaan di mesin pencari lokal menggunakan Structured Data.",
      ],
      en: [
        "Simplify patient appointment reservations via WhatsApp Gateway integration.",
        "Provide clinic staff with an admin CMS to manage service pages and content independently.",
        "Strengthen local search visibility with semantic Structured Data markup.",
      ],
    },
    thumbnail: "/ruqyah.png",
    thumbnailFit: "cover",
    gallery: ["/ruqyah.png"],
    technologies: ["Django", "Python", "Tailwind CSS", "PostgreSQL"],
    techStack: {
      frontend: ["Tailwind CSS", "HTML / Django Templates"],
      backend: ["Django", "Python", "WhatsApp Gateway"],
      database: ["PostgreSQL"],
    },
    features: {
      id: [
        "Sistem reservasi jadwal pasien terhubung langsung dengan WhatsApp Gateway",
        "Manajemen konten layanan dan informasi klinik via Django Admin",
        "Optimasi SEO lokal menggunakan Structured Data",
        "Desain antarmuka yang tenang, responsif, dan mudah dibaca di desktop maupun mobile",
      ],
      en: [
        "Patient appointment reservation flow connected to WhatsApp Gateway",
        "Clinic content and service management powered by Django Admin",
        "Local SEO optimization implementing Structured Data",
        "Clean, responsive layout accessible across mobile and desktop devices",
      ],
    },
    architecture: {
      id: "Aplikasi web monolith terstruktur berbasis Python & Django dengan penyimpanan relasional PostgreSQL, antarmuka Tailwind CSS, serta integrasi WhatsApp Gateway untuk konfirmasi reservasi.",
      en: "Structured Python & Django web architecture backed by PostgreSQL, styled with Tailwind CSS, and connected to WhatsApp Gateway for booking handoff.",
    },
    role: {
      id: "Full-Stack Web Developer — membangun tampilan halaman, alur reservasi WhatsApp Gateway, konfigurasi Django Admin, dan markup SEO Structured Data.",
      en: "Full-Stack Web Developer — engineered the clinic UI, WhatsApp Gateway reservation workflow, Django Admin setup, and local SEO Structured Data.",
    },
    accent: "from-green-500 via-emerald-400 to-teal-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/ruqyah-syariyyah",
    liveUrl: "https://ruqyah-syariyyah.vercel.app",
  },
  {
    id: "warkop-qr-payment",
    number: "09",
    title: "Warkop QR Payment System",
    category: "Internal Systems",
    status: {
      id: "Live Production",
      en: "Live Production",
    },
    description: {
      id: "Sistem pemesanan warkop berbasis QR meja yang menyatukan portal pembeli, kasir, dan admin dengan sinkronisasi Firestore & Google Sheets.",
      en: "QR-based café ordering system uniting customer, cashier, and admin portals with QRIS/cash checkout, Firestore sync, and Google Sheets.",
    },
    fullDescription: {
      id: "Sistem pemesanan warkop berbasis QR yang menghubungkan mode pembeli, kasir, dan admin dalam satu aplikasi. Pembeli dapat scan QR meja, memilih menu beserta varian, lalu membayar via tunai atau QRIS; kasir dapat memantau pesanan masuk, konfirmasi pembayaran, dan melihat riwayat transaksi; sementara admin mengelola menu, meja, QR code, laporan, pajak, keamanan akses, sinkronisasi Firestore, dan integrasi Google Sheets.",
      en: "QR-based café ordering system uniting customer, cashier, and admin portals in one app. Customers scan table QR codes, choose items with custom variants, and pay via cash or QRIS; cashiers monitor orders and confirm payments; while admins manage menus, tables, QR codes, sales reports, tax settings, Firestore sync, and Google Sheets integration.",
    },
    backgroundAndProblem: {
      id: "Pemesanan manual saat jam sibuk di kedai kopi/warkop sering menimbulkan antrean kasir, kesalahan catatan varian pesanan, serta menyulitkan rekap laporan penjualan harian.",
      en: "Manual order taking during peak café hours creates cashier bottlenecks, variant mix-ups, and tedious end-of-day sales reconciliation.",
    },
    objectives: {
      id: [
        "Menghubungkan alur pembeli (scan QR meja), kasir (antrean & konfirmasi bayar), dan admin dalam satu aplikasi terpadu.",
        "Mendukung pembayaran tunai maupun QRIS beserta sinkronisasi status pesanan secara real-time.",
        "Menyediakan pengelolaan menu, QR meja, pajak, serta pencatatan laporan terintegrasi Google Sheets.",
      ],
      en: [
        "Unify customer table QR ordering, live cashier confirmation, and admin operations in one web app.",
        "Support both cash and QRIS payments with instant Firestore order updates.",
        "Equip admins with menu/table QR management, tax settings, and Google Sheets reporting.",
      ],
    },
    thumbnail: "/warkop-payment.svg",
    thumbnailFit: "cover",
    gallery: ["/warkop-payment.svg"],
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Firebase",
      "Firestore",
      "QR Code",
    ],
    techStack: {
      frontend: ["React.js", "TypeScript", "Vite"],
      database: ["Firebase", "Cloud Firestore"],
      infrastructure: ["Firebase Hosting"],
      tools: ["QR Code Generator", "Google Sheets Integration"],
    },
    features: {
      id: [
        "Mode Pembeli: scan QR meja, pilih menu & varian kustom, bayar via tunai atau QRIS",
        "Mode Kasir: pantau pesanan masuk real-time, konfirmasi pembayaran, dan riwayat transaksi",
        "Mode Admin: kelola menu, daftar meja, generator QR code, pajak, dan kontrol akses",
        "Sinkronisasi data instan menggunakan Cloud Firestore dan integrasi laporan Google Sheets",
      ],
      en: [
        "Customer Mode: scan table QR codes, pick items with custom variants, and pay via cash or QRIS",
        "Cashier Mode: monitor incoming orders live, verify payments, and inspect transaction history",
        "Admin Mode: manage menus, tables, QR code generation, taxes, and access controls",
        "Real-time Cloud Firestore synchronization paired with Google Sheets reporting",
      ],
    },
    architecture: {
      id: "Single-page application React + TypeScript + Vite yang terhubung langsung ke listener real-time Cloud Firestore sehingga pesanan dari meja pembeli langsung tampil pada antrean kasir dan tersinkronisasi dengan dashboard laporan admin serta Google Sheets.",
      en: "React, TypeScript, and Vite single-page application wired to Cloud Firestore real-time listeners so table orders flow instantaneously from customer devices to the cashier queue, admin analytics, and Google Sheets.",
    },
    role: {
      id: "Full-Stack Developer — merancang ketiga portal peran (Pembeli, Kasir, Admin), alur QR meja, sinkronisasi Firestore, dan integrasi Google Sheets.",
      en: "Full-Stack Developer — designed and implemented Customer, Cashier, and Admin portals, table QR tooling, Firestore real-time sync, and Google Sheets integration.",
    },
    challenges: {
      id: [
        "Menjaga konsistensi status pesanan antara perangkat pembeli dan kasir secara bersamaan tanpa perlu reload manual.",
      ],
      en: [
        "Keeping order states synchronized simultaneously between customer devices and the cashier counter without manual refreshes.",
      ],
    },
    solutions: {
      id: [
        "Menggunakan subscription real-time Cloud Firestore untuk memperbarui daftar pesanan, status pembayaran, dan riwayat transaksi seketika.",
      ],
      en: [
        "Implemented Cloud Firestore real-time subscriptions so new orders, payment confirmations, and status transitions update live across clients.",
      ],
    },
    accent: "from-cyan-500 via-blue-500 to-rose-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/system_payment-warkop",
    liveUrl: "https://warkop-d23a1.web.app",
  },
  {
    id: "fintech-core-api",
    number: "10",
    title: "FinTech Core API",
    category: "APIs",
    status: {
      id: "Live Sandbox",
      en: "Live Sandbox",
    },
    description: {
      id: "Monorepo microservices transaksi keuangan berbasis Go & Clean Architecture dengan enkripsi AES-GCM, gRPC, dan PostgreSQL row locking.",
      en: "Go financial transaction microservices monorepo with Clean Architecture, AES-GCM encryption, gRPC, and PostgreSQL row-locked ledgers.",
    },
    fullDescription: {
      id: "Monorepo platform transaksi keuangan berbasis microservices dengan backend Go dan pendekatan Clean Architecture. Sistem mencakup Auth Service untuk JWT, RBAC, bcrypt, enkripsi data user AES-GCM, dan HMAC email lookup; Transaction Service untuk deposit, withdraw, transfer, monthly report, Server-Sent Events, serta ledger PostgreSQL dengan row locking untuk menjaga konsistensi transaksi. Dilengkapi dashboard Next.js dan demo Streamlit aman untuk showcase arsitektur, endpoint explorer, snapshot ledger, dan simulasi transaksi tanpa koneksi ke sistem finansial produksi.",
      en: "High-concurrency financial transaction monorepo engineered in Go following Clean Architecture principles. Features an Auth Service (JWT, RBAC, bcrypt, AES-GCM user data encryption, HMAC email lookups) and Transaction Service (deposits, withdrawals, transfers, monthly reports, Server-Sent Events, and PostgreSQL row-locked ledgers). Includes a Next.js dashboard and secure Streamlit sandbox for architectural demonstration without touching production networks.",
    },
    backgroundAndProblem: {
      id: "Sistem finansial dengan banyak transaksi bersamaan menghadapi risiko race condition pada saldo ledger serta ancaman kebocoran data sensitif pengguna apabila autentikasi dan pencatatan transaksi tidak diisolasi dengan pengamanan ketat.",
      en: "Concurrent financial operations risk ledger balance race conditions and sensitive PII exposure if authentication, encryption, and transactional isolation are not strictly architected.",
    },
    objectives: {
      id: [
        "Memisahkan tanggung jawab Auth Service dan Transaction Service melalui Clean Architecture berbasis Go dan gRPC.",
        "Menjaga konsistensi saldo transaksi dengan PostgreSQL row locking dan enkripsi profil pengguna menggunakan AES-GCM + HMAC lookup.",
        "Menyediakan sandbox demonstrasi aman (Next.js & Streamlit) untuk eksplorasi endpoint dan simulasi ledger.",
      ],
      en: [
        "Separate Auth Service and Transaction Service responsibilities via Go Clean Architecture and gRPC.",
        "Guarantee ledger accuracy with PostgreSQL row locking and protect user data with AES-GCM encryption and HMAC email lookups.",
        "Offer safe interactive sandboxes (Next.js & Streamlit) for endpoint exploration and ledger simulation.",
      ],
    },
    thumbnail: "/fintech-core-api.svg",
    thumbnailFit: "cover",
    gallery: ["/fintech-core-api.svg"],
    technologies: [
      "Go",
      "Microservices",
      "PostgreSQL",
      "MySQL",
      "gRPC",
      "Docker",
      "Next.js",
      "Streamlit",
    ],
    techStack: {
      frontend: ["Next.js", "Streamlit"],
      backend: ["Go", "Microservices", "gRPC", "JWT + RBAC + bcrypt", "AES-GCM / HMAC", "Server-Sent Events"],
      database: ["PostgreSQL", "MySQL"],
      infrastructure: ["Docker"],
    },
    features: {
      id: [
        "Auth Service (Go + MySQL): JWT, RBAC, bcrypt, enkripsi data user AES-GCM, dan HMAC email lookup",
        "Transaction Service (Go + PostgreSQL): deposit, withdraw, transfer, dan laporan bulanan",
        "PostgreSQL row locking (SELECT FOR UPDATE) untuk menjaga konsistensi saldo ledger",
        "Komunikasi antar-service melalui gRPC dan streaming event transaksi via Server-Sent Events (SSE)",
        "Dashboard Next.js & demo Streamlit aman untuk endpoint explorer dan simulasi snapshot ledger",
      ],
      en: [
        "Auth Service (Go + MySQL): JWT, RBAC, bcrypt, AES-GCM profile encryption, and HMAC email lookup",
        "Transaction Service (Go + PostgreSQL): deposits, withdrawals, transfers, and monthly reports",
        "PostgreSQL row locking (SELECT FOR UPDATE) guaranteeing atomic ledger consistency",
        "Inter-service gRPC validation and live Server-Sent Events (SSE) transaction feeds",
        "Next.js dashboard & safe Streamlit sandbox for endpoint exploration and ledger snapshots",
      ],
    },
    architecture: {
      id: "Monorepo microservices Go berpola Clean Architecture memisahkan Auth Service (penyimpanan pengguna MySQL dengan AES-GCM & HMAC) dan Transaction Service (ledger PostgreSQL dengan row locking). Layanan berkomunikasi melalui gRPC, mengalirkan status ke klien lewat Server-Sent Events, dicontainerisasi dengan Docker, serta dilengkapi antarmuka Next.js dan Streamlit.",
      en: "Clean Architecture Go microservices monorepo separating Auth Service (MySQL user store with AES-GCM & HMAC) from Transaction Service (PostgreSQL row-locked ledger). Services communicate via gRPC, stream status via Server-Sent Events, ship in Docker containers, and pair with Next.js and Streamlit showcase interfaces.",
    },
    role: {
      id: "Backend & Systems Engineer — merancang batas microservices Go, menerapkan enkripsi AES-GCM/HMAC dan row locking ledger PostgreSQL, serta membangun sandbox demo Streamlit dan dashboard Next.js.",
      en: "Backend & Systems Engineer — designed the Go microservice boundaries, implemented AES-GCM/HMAC encryption and PostgreSQL row-locked ledgers, and built the Streamlit sandbox and Next.js dashboard.",
    },
    challenges: {
      id: [
        "Mencegah double-spending dan ketidaksesuaian saldo ketika beberapa transfer berjalan bersamaan pada akun yang sama.",
        "Memungkinkan pencarian akun berdasarkan email tanpa menyimpan email dalam bentuk plaintext di basis data.",
      ],
      en: [
        "Preventing double-spending and balance drift under concurrent transfers targeting the same account.",
        "Supporting indexed email lookups without storing raw plaintext user emails in the database.",
      ],
    },
    solutions: {
      id: [
        "Menerapkan penguncian baris PostgreSQL (row locking) di dalam transaksi ACID dengan representasi nominal integer yang presisi.",
        "Menggunakan enkripsi AES-GCM untuk payload profil dan hash deterministik HMAC untuk kolom pencarian email.",
      ],
      en: [
        "Enforced PostgreSQL row-level locks inside ACID transactions alongside exact integer currency amounts.",
        "Paired AES-GCM encrypted user profiles with deterministic HMAC email hashes for secure indexed lookups.",
      ],
    },
    accent: "from-emerald-500 via-cyan-500 to-blue-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/fintech_api",
    liveUrl:
      "https://share.streamlit.io/nabilrobbani84-debug/fintech_api/main/streamlit_app.py",
    documentationUrl: "https://github.com/nabilrobbani84-debug/fintech_api#readme",
    featured: true,
  },
  {
    id: "bookwise-library",
    number: "11",
    title: "BookWise Library",
    category: "Web Apps",
    status: {
      id: "Full-Stack Web App",
      en: "Full-Stack Web App",
    },
    description: {
      id: "Sistem perpustakaan universitas dengan peminjaman digital, pelacakan stok buku real-time PostgreSQL, dan autentikasi multi-role NextAuth.",
      en: "University library platform featuring digital borrowing, live PostgreSQL book inventory tracking, and multi-role NextAuth authentication.",
    },
    fullDescription: {
      id: "Sistem perpustakaan universitas modern dengan fitur peminjaman digital dan manajemen stok buku real-time. Menggunakan PostgreSQL untuk manajemen relasi data yang kompleks dengan performa tinggi, keamanan data terjamin, dan autentikasi multi-role via NextAuth.",
      en: "Modern university library system featuring digital borrowing and real-time book inventory management. Uses PostgreSQL for complex relational data handling with high performance, structured data security, and multi-role authentication via NextAuth.",
    },
    backgroundAndProblem: {
      id: "Pengelolaan koleksi buku kampus memerlukan pencatatan peminjam, ketersediaan eksemplar, dan pemisahan hak akses mahasiswa serta pustakawan secara terpusat.",
      en: "University libraries require accurate tracking of borrowed copies, member circulation history, and clear permission boundaries between students and staff.",
    },
    objectives: {
      id: [
        "Membangun katalog buku universitas dengan pelacakan stok ketersediaan secara real-time.",
        "Mengelola relasi data peminjaman dan pengguna secara konsisten di PostgreSQL.",
        "Mengamankan alur login multi-role menggunakan NextAuth.",
      ],
      en: [
        "Build a university book catalog with real-time copy availability tracking.",
        "Model relational circulation and inventory data cleanly in PostgreSQL.",
        "Secure multi-role member and admin access using NextAuth.",
      ],
    },
    thumbnail: "/bookwise.png",
    thumbnailFit: "cover",
    gallery: ["/bookwise.png"],
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "NextAuth", "Figma"],
    techStack: {
      frontend: ["Next.js", "Tailwind CSS"],
      backend: ["Next.js Route Handlers", "NextAuth"],
      database: ["PostgreSQL"],
      tools: ["Figma"],
    },
    features: {
      id: [
        "Katalog digital perpustakaan universitas dengan pembaruan stok buku real-time",
        "Sistem peminjaman buku digital dan manajemen relasi data peminjam",
        "Autentikasi multi-role menggunakan NextAuth",
        "Rancangan antarmuka modern hasil implementasi dari prototipe Figma",
      ],
      en: [
        "Digital university book catalog with live stock availability updates",
        "Digital borrowing workflows backed by relational circulation records",
        "Multi-role authentication powered by NextAuth",
        "Clean user interface translated from Figma prototypes",
      ],
    },
    architecture: {
      id: "Aplikasi full-stack Next.js yang terintegrasi dengan PostgreSQL untuk pengelolaan relasi tabel buku, peminjaman, dan pengguna, dilengkapi sesi autentikasi NextAuth serta styling Tailwind CSS.",
      en: "Full-stack Next.js application wired to PostgreSQL relational tables for books, loans, and users, secured with NextAuth sessions and styled with Tailwind CSS.",
    },
    role: {
      id: "Full-Stack Developer — merancang skema relasional PostgreSQL, mengonfigurasi autentikasi NextAuth, dan membangun antarmuka Next.js + Tailwind CSS.",
      en: "Full-Stack Developer — modeled the PostgreSQL relational schema, configured NextAuth roles, and built the Next.js + Tailwind CSS interface.",
    },
    accent: "from-blue-500 via-indigo-500 to-violet-600",
    githubUrl: "https://github.com/nabilrobbani84-debug/university-_library",
  },
  {
    id: "recruitment-platform",
    number: "12",
    title: "Recruitment Platform",
    category: "Web Apps",
    status: {
      id: "Frontend Web App",
      en: "Frontend Web App",
    },
    description: {
      id: "Platform pencarian kerja dengan pencarian cerdas, filter multi-kriteria, dan dashboard pelamar responsif berbasis React & TypeScript.",
      en: "Modern recruitment & job-hunting web platform featuring smart search, multi-criteria filtering, and responsive applicant dashboards.",
    },
    fullDescription: {
      id: "Platform pencarian kerja modern yang menghubungkan talenta dengan perusahaan impian. Menampilkan antarmuka yang bersih dengan fitur pencarian kerja canggih, sistem filter multi-kriteria, dan dashboard pelamar yang intuitif dan responsif di semua perangkat.",
      en: "Modern recruitment and job-hunting platform connecting talented professionals with forward-thinking companies. Offers a clean interface with smart job search, multi-criteria filters, and responsive applicant tracking dashboards across all devices.",
    },
    backgroundAndProblem: {
      id: "Kandidat pencari kerja sering kesulitan menyaring daftar lowongan yang banyak tanpa kontrol pencarian multi-kriteria dan tampilan status lamaran yang rapi di perangkat desktop maupun mobile.",
      en: "Job seekers struggle to sift through broad listings when portals lack crisp multi-criteria filters and a readable applicant dashboard across devices.",
    },
    objectives: {
      id: [
        "Menyediakan pencarian lowongan cepat dengan penyaringan multi-kriteria yang jelas.",
        "Merancang dashboard pelamar yang responsif dan konsisten di desktop, tablet, dan mobile.",
      ],
      en: [
        "Deliver responsive job discovery with clear multi-criteria filter controls.",
        "Provide a clean applicant tracking interface that adapts cleanly across screen sizes.",
      ],
    },
    thumbnail: "/recruitment.png",
    thumbnailFit: "cover",
    gallery: ["/recruitment.png"],
    technologies: ["TypeScript", "React.js", "Tailwind CSS", "Figma"],
    techStack: {
      frontend: ["React.js", "TypeScript", "Tailwind CSS"],
      tools: ["Figma"],
    },
    features: {
      id: [
        "Pencarian lowongan kerja cepat dengan dukungan filter multi-kriteria",
        "Dashboard pelamar untuk meninjau daftar lamaran secara terorganisir",
        "Antarmuka bersih dan responsif hasil translasi desain Figma ke React + TypeScript",
      ],
      en: [
        "Fast job search paired with multi-criteria filtering",
        "Structured applicant dashboard for reviewing submitted applications",
        "Clean, responsive UI translated from Figma into React and TypeScript",
      ],
    },
    architecture: {
      id: "Aplikasi frontend modular berbasis React.js dan TypeScript dengan sistem komponen Tailwind CSS yang responsif untuk pencarian, pemfilteran daftar lowongan, dan tampilan dashboard kandidat.",
      en: "Modular React.js and TypeScript frontend built with reusable Tailwind CSS components for search bars, filter panels, job cards, and applicant dashboards.",
    },
    role: {
      id: "Frontend Developer — mengimplementasikan halaman pencarian, logika filter multi-kriteria, dan komponen responsif dari Figma.",
      en: "Frontend Developer — implemented the search views, multi-criteria filtering state, and responsive React components from Figma.",
    },
    accent: "from-blue-400 via-cyan-400 to-sky-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/Recruitment",
  },
  {
    id: "modiva-app",
    number: "13",
    title: "Modiva App",
    category: "Mobile Apps",
    status: {
      id: "Mobile App (Scrum & UAT)",
      en: "Mobile App (Scrum & UAT)",
    },
    description: {
      id: "Aplikasi mobile React Native untuk pemantauan konsumsi Tablet Tambah Darah (TTD) remaja putri, laporan digital, dan edukasi kesehatan.",
      en: "React Native mobile app monitoring iron supplementation among young women, with compliance dashboards, education modules, and UAT verification.",
    },
    fullDescription: {
      id: "Aplikasi mobile monitoring TTD (Tablet Tambah Darah) remaja putri dengan sistem pelaporan digital yang terintegrasi, dashboard kepatuhan untuk tenaga kesehatan, dan fitur edukasi kesehatan terpadu. Dikembangkan menggunakan metodologi Scrum dan diuji dengan Blackbox Testing & UAT.",
      en: "Mobile tracking application for iron supplementation among young women, featuring integrated digital reporting, health worker compliance dashboards, and health education modules. Developed using Scrum and thoroughly verified with Blackbox Testing and UAT.",
    },
    backgroundAndProblem: {
      id: "Pemantauan kepatuhan konsumsi Tablet Tambah Darah (TTD) secara manual menyulitkan remaja putri mencatat progres rutin sekaligus menghambat tenaga kesehatan memantau tingkat kepatuhan secara menyeluruh.",
      en: "Manual logging of iron tablet supplementation makes routine adherence harder to sustain for young women and limits health workers' visibility into compliance trends.",
    },
    objectives: {
      id: [
        "Memudahkan pelaporan konsumsi TTD dan pemantauan tren hemoglobin langsung dari aplikasi mobile.",
        "Menyediakan dashboard kepatuhan terintegrasi bagi tenaga kesehatan dan materi edukasi kesehatan.",
        "Memastikan keandalan alur pengguna melalui siklus Scrum, Blackbox Testing, dan User Acceptance Testing (UAT).",
      ],
      en: [
        "Make daily iron tablet logging and hemoglobin trend visibility effortless on mobile devices.",
        "Equip health workers with structured compliance tracking alongside integrated health education.",
        "Validate functional reliability through Scrum sprints, Blackbox Testing, and UAT.",
      ],
    },
    thumbnail: "/modiva_v2.png",
    thumbnailFit: "contain",
    gallery: ["/modiva_v2.png"],
    technologies: ["React Native", "Expo", "NativeWind", "Figma", "Scrum", "UAT"],
    techStack: {
      frontend: ["React Native", "Expo", "NativeWind"],
      tools: ["Figma", "Scrum", "Blackbox Testing", "UAT"],
    },
    features: {
      id: [
        "Pencatatan konsumsi vitamin / TTD harian dengan indikator progres visual",
        "Visualisasi tren hemoglobin dan riwayat pelaporan digital terintegrasi",
        "Dashboard kepatuhan bagi tenaga kesehatan untuk pemantauan peserta",
        "Modul edukasi kesehatan terpadu ('Tahukah Kamu?') bagi remaja putri",
        "Diverifikasi menyeluruh menggunakan Blackbox Testing & User Acceptance Testing (UAT)",
      ],
      en: [
        "Daily iron tablet intake reporting with visual completion progress",
        "Hemoglobin trend visualization and integrated digital intake logs",
        "Compliance overview dashboards designed for health workers",
        "Built-in adolescent health education tips and modules",
        "Verified end-to-end through Blackbox Testing and User Acceptance Testing (UAT)",
      ],
    },
    architecture: {
      id: "Aplikasi mobile lintas platform dibangun menggunakan React Native + Expo dan styling NativeWind mengikuti rancangan prototipe Figma, dikelola dalam iterasi Scrum serta divalidasi dengan skenario pengujian Blackbox & UAT.",
      en: "Cross-platform mobile architecture engineered with React Native, Expo, and NativeWind from Figma wireframes, delivered in Scrum iterations and verified with Blackbox Testing & UAT.",
    },
    role: {
      id: "Mobile Developer & QA Contributor — mengimplementasikan layar aplikasi React Native, menyusun alur pelaporan konsumsi, serta menjalankan Blackbox Testing & UAT.",
      en: "Mobile Developer & QA Contributor — built React Native screens, wired reporting workflows, and executed Blackbox Testing & UAT.",
    },
    accent: "from-rose-500 via-pink-500 to-red-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/mobile_app_Tester",
    liveUrl: "https://modiva.nurulfikri.ac.id/landingpage/mobile-app/",
  },
  {
    id: "helpdesk-hub",
    number: "14",
    title: "Helpdesk Hub",
    category: "Internal Systems",
    status: {
      id: "Full-Stack Ticketing",
      en: "Full-Stack Ticketing",
    },
    description: {
      id: "Ticketing system berbasis React.js, Laravel & MySQL dengan pelaporan detail, auto-assignment agen, dan RBAC tiga peran.",
      en: "Web ticketing system built with React.js, Laravel & MySQL featuring detailed reporting, agent auto-assignment, and three-tier RBAC.",
    },
    fullDescription: {
      id: "Ticketing system berbasis web yang komprehensif dengan fitur reporting detail, sistem auto-assignment tiket ke agen yang tersedia, dan Role-Based Access Control (RBAC) menggunakan tiga level pengguna: Admin, Agent, dan User untuk manajemen permintaan dukungan yang efisien.",
      en: "Comprehensive web ticketing system with detailed reporting, auto-assignment to available support agents, and Role-Based Access Control (RBAC) across Admin, Agent, and User tiers for structured support request management.",
    },
    backgroundAndProblem: {
      id: "Permintaan dukungan internal yang tidak terpusat membuat distribusi beban kerja agen tidak merata dan memperlambat pelacakan status penyelesaian tiket.",
      en: "Unstructured support inquiries create uneven agent workloads and reduce visibility into open, in-progress, and resolved support tickets.",
    },
    objectives: {
      id: [
        "Mengotomatiskan pembagian tiket baru ke agen dukungan yang tersedia (auto-assignment).",
        "Memisahkan wewenang Admin, Agent, dan User secara tegas melalui RBAC.",
        "Menyediakan filter tanggal, pencarian tiket, dan pelaporan status yang terstruktur.",
      ],
      en: [
        "Automate incoming ticket distribution to available support agents.",
        "Enforce clear Admin, Agent, and User permission scopes via RBAC.",
        "Offer date-range filtering, search, and detailed ticket resolution reports.",
      ],
    },
    thumbnail: "/helpdesk.png",
    thumbnailFit: "cover",
    gallery: ["/helpdesk.png"],
    technologies: ["React.js", "Laravel", "MySQL"],
    techStack: {
      frontend: ["React.js"],
      backend: ["Laravel", "REST API", "RBAC"],
      database: ["MySQL"],
    },
    features: {
      id: [
        "Auto-assignment tiket masuk ke agen dukungan yang tersedia",
        "Role-Based Access Control (RBAC) tiga level: Admin, Agent, dan User",
        "Pelacakan tab status tiket (New, In Progress, Completed) beserta filter tanggal dan pencarian",
        "Laporan detail riwayat penanganan permintaan dukungan",
      ],
      en: [
        "Automatic assignment of new tickets to available support agents",
        "Three-tier Role-Based Access Control covering Admin, Agent, and User",
        "Status tabs (New, In Progress, Completed) with search and date-range filters",
        "Detailed reporting across support ticket resolution histories",
      ],
    },
    architecture: {
      id: "Frontend React.js terhubung ke backend Laravel dan basis data MySQL untuk menangani manajemen tiket, aturan pembagian agen otomatis, serta otorisasi peran Admin, Agent, dan User.",
      en: "React.js client backed by Laravel APIs and MySQL handling ticket lifecycles, agent auto-assignment rules, and three-role RBAC enforcement.",
    },
    role: {
      id: "Full-Stack Developer — membangun dashboard pengelolaan tiket, logika auto-assignment Laravel, serta pemisahan hak akses 3 peran.",
      en: "Full-Stack Developer — built the ticketing dashboard UI, Laravel auto-assignment logic, and three-tier role permissions.",
    },
    accent: "from-blue-500 via-cyan-400 to-teal-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/helpdesk",
  },
  {
    id: "web-movieapp",
    number: "15",
    title: "Web MovieApp",
    category: "Web Apps",
    status: {
      id: "Web Application",
      en: "Web Application",
    },
    description: {
      id: "Aplikasi katalog film berbasis React.js yang terintegrasi TMDB API dengan pencarian real-time, halaman detail film, dan sistem rating.",
      en: "Cinema discovery web app built with React.js and TMDB API featuring real-time search, detailed movie overviews, and rating displays.",
    },
    fullDescription: {
      id: "Web application informatif film yang menampilkan koleksi film dengan data lengkap dari TMDB API. Dilengkapi fitur pencarian real-time, halaman detail film, sistem rating, dan state management yang efisien untuk pengalaman browsing film yang menyenangkan.",
      en: "Informative cinema web application showcasing movie discovery powered by the TMDB API. Features real-time search, movie detail overviews, rating systems, and clean state management for smooth film browsing.",
    },
    backgroundAndProblem: {
      id: "Pengguna membutuhkan antarmuka katalog film yang ringan untuk mencari rilisan terbaru, membaca detail film, dan memeriksa rating langsung dari data TMDB API.",
      en: "Movie fans needed a lightweight discovery interface to search films, inspect synopses, and view ratings straight from the live TMDB API.",
    },
    objectives: {
      id: [
        "Mengintegrasikan endpoint TMDB API untuk daftar rilisan, pencarian langsung, dan detail film.",
        "Mengelola state pencarian dan navigasi katalog secara responsif di React.js.",
      ],
      en: [
        "Integrate TMDB API endpoints for movie releases, live search, and film detail pages.",
        "Manage catalog filtering and navigation smoothly in React.js.",
      ],
    },
    thumbnail: "/movieapp.png",
    thumbnailFit: "cover",
    gallery: ["/movieapp.png"],
    technologies: ["React.js", "CSS", "TMDB API"],
    techStack: {
      frontend: ["React.js", "CSS"],
      tools: ["TMDB API"],
    },
    features: {
      id: [
        "Koleksi katalog film dinamis yang diambil langsung dari TMDB API",
        "Pencarian film secara real-time tanpa reload halaman",
        "Halaman detail film lengkap beserta informasi rating",
      ],
      en: [
        "Dynamic cinema catalog fetched live from the TMDB API",
        "Real-time search filtering without page reloads",
        "Dedicated movie detail views displaying synopses and ratings",
      ],
    },
    architecture: {
      id: "Single-page web application menggunakan React.js dan CSS kustom dengan konsumsi data asinkron dari REST endpoint TMDB API.",
      en: "React.js single-page application styled with custom CSS and asynchronous REST requests against TMDB API endpoints.",
    },
    accent: "from-purple-500 via-violet-500 to-pink-500",
    githubUrl: "https://github.com/nabilrobbani84/MF-Project2-Kelompok4",
  },
  {
    id: "kidstation",
    number: "16",
    title: "Kidstation",
    category: "Internal Systems",
    status: {
      id: "Retail POS System",
      en: "Retail POS System",
    },
    description: {
      id: "Sistem manajemen stok dan kasir (POS) toko perlengkapan bayi berbasis Laravel & MySQL dengan dashboard analitik penjualan real-time.",
      en: "Inventory management and Point-of-Sale (POS) system for baby retail built with Laravel, MySQL & Bootstrap with live sales analytics.",
    },
    fullDescription: {
      id: "Sistem manajemen stok dan kasir (POS) untuk toko bayi premium dengan dashboard analitik penjualan real-time. Fitur utama meliputi manajemen produk, transaksi kasir, laporan harian/bulanan, dan manajemen stok otomatis untuk membantu operasional toko berjalan lebih efisien.",
      en: "Inventory management and Point-of-Sale (POS) system for premium baby apparel retail with real-time sales analytics. Core features include product cataloging, checkout transactions, daily/monthly reports, and automated stock updates.",
    },
    backgroundAndProblem: {
      id: "Operasional ritel toko perlengkapan bayi memerlukan sinkronisasi langsung antara transaksi penjualan kasir, pencatatan pengeluaran, dan pembaruan stok barang agar laporan harian selalu akurat.",
      en: "Retail baby store operations need tight synchronization between point-of-sale checkouts, expense logs, and remaining stock counts for accurate daily reporting.",
    },
    objectives: {
      id: [
        "Menyatukan transaksi kasir (POS), pencatatan pengeluaran, dan manajemen produk dalam satu dashboard admin.",
        "Memperbarui stok secara otomatis setiap transaksi terjadi serta menyajikan grafik penjualan dan laporan harian/bulanan.",
      ],
      en: [
        "Unify POS checkouts, expense tracking, and product inventory inside one admin dashboard.",
        "Automate stock deductions per transaction and generate daily/monthly sales charts and reports.",
      ],
    },
    thumbnail: "/kidstation.png",
    thumbnailFit: "cover",
    gallery: ["/kidstation.png"],
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    techStack: {
      frontend: ["Bootstrap", "Blade Templates"],
      backend: ["Laravel", "PHP"],
      database: ["MySQL"],
    },
    features: {
      id: [
        "Dashboard analitik penjualan, pengeluaran, jumlah transaksi, dan grafik tren",
        "Modul kasir (POS) dengan pengurangan dan pembaruan stok produk otomatis",
        "Manajemen katalog data produk dan histori transaksi terbaru",
        "Pembuatan laporan operasional harian dan bulanan",
      ],
      en: [
        "Sales analytics dashboard tracking revenue, expenses, transaction volume, and trend charts",
        "Point-of-Sale checkout module wired directly to automated inventory updates",
        "Product catalog management and live recent-transactions ledger",
        "Automated daily and monthly operational reporting",
      ],
    },
    architecture: {
      id: "Arsitektur MVC Laravel dengan penyimpanan relasional MySQL untuk produk, transaksi penjualan, pengeluaran, dan stok, serta antarmuka dashboard operasional berbasis Bootstrap.",
      en: "Laravel MVC architecture backed by a relational MySQL schema for products, sales, expenses, and inventory, paired with a Bootstrap operational dashboard.",
    },
    role: {
      id: "Full-Stack Developer — membangun sistem POS Laravel, skema tabel MySQL, pembaruan stok otomatis, serta dashboard grafik penjualan & pengeluaran.",
      en: "Full-Stack Developer — developed the Laravel POS modules, MySQL schema, automated stock workflows, and sales/expense analytics views.",
    },
    accent: "from-indigo-500 via-blue-500 to-cyan-500",
    githubUrl: "https://github.com/nabilrobbani84-debug/kidstation",
  },
];
