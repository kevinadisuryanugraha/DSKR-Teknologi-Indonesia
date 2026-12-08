export type Lang = "id" | "en";

export interface BiText {
  id: string;
  en: string;
}

export interface ServiceItem {
  num: string;
  slug: string;
  title: BiText;
  shortTitle: BiText;
  tagline: BiText;
  summary: BiText;
  subItems: { name: BiText; desc: BiText }[];
  fits: BiText[];
  deliverables: BiText[];
  codeSnippetTitle: string;
  codeSnippet: string;
}

export interface PortfolioProject {
  id: string;
  name: string;
  url: string;
  domain: string;
  image: string;
  category: "edtech" | "enterprise" | "business" | "philanthropy" | "emerging";
  categoryLabel: BiText;
  summary: BiText;
  contributor?: boolean;
}

export interface Founder {
  initials: string;
  name: string;
  role: string;
  bio: BiText;
  focus: string[];
}

export const SITE_INFO = {
  brand: "PT DSKR Teknologi Indonesia",
  shortBrand: "DSKR",
  tagline: {
    id: "Satu Mitra, Semua Layanan IT.",
    en: "One Partner, All IT Solutions.",
  },
  subTagline: {
    id: "Kami merancang sistem custom, menata infrastruktur jaringan dan server, hingga melatih staf Anda—dalam satu kemitraan yang akuntabel dari hulu ke hilir.",
    en: "We engineer custom software, harden network and server infrastructure, and train your operational teams—under one accountable engineering partnership.",
  },
  contact: {
    address: {
      id: "KP Cikeas Nagrak, RT 001/RW 001, Kel. Nagrak, Kec. Gunung Putri, Kab. Bogor, Jawa Barat 16967",
      en: "KP Cikeas Nagrak, RT 001/RW 001, Nagrak, Gunung Putri, Bogor Regency, West Java 16967",
    },
    whatsappDisplay: "+62 852-8000-3049",
    whatsappHref: "https://wa.me/6285280003049",
    email: "info@dskrteknologiindonesia.com",
    website: "https://dskrteknologiindonesia.com",
    hours: {
      id: "Senin–Jumat, 09.00–17.00 WIB",
      en: "Monday–Friday, 09:00–17:00 WIB",
    },
  },
};

export const LEGAL_INFO = {
  entityName: "PT DSKR Teknologi Indonesia",
  entityType: {
    id: "Perseroan Perorangan · PMDN (Skala Usaha Mikro)",
    en: "Single-Member PT · Domestic Investment (PMDN)",
  },
  skNumber: "AHU-A145473.AH.01.30.Tahun 2026 (3 Desember 2026)",
  nib: "0412260153192 (OSS, 4 Desember 2026)",
  npwp: "1000000012262659 (KPP Pratama Cibinong, 3 Desember 2026)",
  domicile: {
    id: "Kabupaten Bogor, Jawa Barat",
    en: "Bogor Regency, West Java, Indonesia",
  },
  scopeSummary: {
    id: "Bidang usaha resmi: pemrograman komputer, pelatihan TIK, penyediaan infrastruktur komputasi & hosting, serta pemeliharaan perangkat keras.",
    en: "Licensed business scope: computer programming, ICT training, cloud/hosting infrastructure, and computer hardware maintenance.",
  },
};

export const SMART_SCHOOL_ECOSYSTEM = {
  badge: {
    id: "FLAGSHIP PRODUCT · DALAM PENGEMBANGAN",
    en: "FLAGSHIP PRODUCT · IN DEVELOPMENT",
  },
  title: "Smart School Ecosystem",
  tagline: "One School. One Integrated Ecosystem.",
  summary: {
    id: "Konsep ekosistem pendidikan terpadu yang menyatukan sekolah, guru, siswa, dan orang tua lewat perangkat lunak akademik, perangkat kelas IoT/RFID, jaringan kampus, dan penguatan kompetensi AI pendidik.",
    en: "An integrated education ecosystem uniting schools, teachers, students, and parents across academic software, IoT/RFID devices, campus infrastructure, and applied AI empowerment.",
  },
  pillars: [
    {
      num: "01",
      title: "Smart School System",
      desc: {
        id: "Sistem akademik, administrasi sekolah, pembayaran digital, Parent Portal, serta rencana integrasi Dapodik.",
        en: "Academic administration, digital tuition billing, Parent Portal, and planned Dapodik sync.",
      },
    },
    {
      num: "02",
      title: "Smart School Devices",
      desc: {
        id: "CCTV keamanan area, absensi digital, kartu RFID, cashless payment kantin/koperasi, hingga interactive smart board.",
        en: "Campus CCTV, biometric/digital attendance, RFID cards, cashless payments, and interactive smart boards.",
      },
    },
    {
      num: "03",
      title: "Smart School Infrastructure",
      desc: {
        id: "Jaringan LAN & Wi-Fi antargedung, manajemen server lokal/cloud, firewall akses, dan keamanan data institusi.",
        en: "Multi-building LAN & Wi-Fi coverage, local/cloud servers, firewall policies, and institutional data safety.",
      },
    },
    {
      num: "04",
      title: "Digital Empowerment",
      desc: {
        id: "Pelatihan AI terapan, literasi keamanan digital, dan pendampingan penguasaan sistem bagi guru serta tenaga tata usaha.",
        en: "Applied AI workshops, digital safety literacy, and hands-on system adoption for teachers and admins.",
      },
    },
  ],
  disclaimer: {
    id: "Status: konsep dalam pengembangan aktif. Rencana integrasi Dapodik memerlukan akses resmi; modul pembayaran dan perangkat bergantung pada kesiapan mitra serta kompatibilitas.",
    en: "Status: active product concept in development. Future Dapodik integration requires official authorization; payment and hardware modules depend on partner compatibility.",
  },
};

export const SERVICES: ServiceItem[] = [
  {
    num: "01",
    slug: "custom-system-development",
    title: {
      id: "Custom System Development",
      en: "Custom System Development",
    },
    shortTitle: { id: "Sistem Custom", en: "Custom Systems" },
    tagline: {
      id: "Sistem informasi dan aplikasi kerja khusus yang mengikuti alur unik institusi Anda—bukan sebaliknya.",
      en: "Bespoke information systems and apps built around your institution's real workflow.",
    },
    summary: {
      id: "Alih-alih memaksa tim Anda beradaptasi dengan software kaku, kami merancang portal publik, PPDB, CBT, HRIS, hingga dashboard operasional dari nol mengikuti tata kelola lembaga, lengkap dengan dokumentasi dan dukungan pasca-rilis.",
      en: "Instead of forcing teams into rigid off-the-shelf software, we engineer public portals, admissions, CBT, HRIS, and operational dashboards tailored to your governance with full documentation and post-launch support.",
    },
    subItems: [
      {
        name: { id: "Portal Institusi & Profil Bisnis", en: "Institutional & Corporate Portals" },
        desc: {
          id: "Website resmi sekolah, pesantren, UMKM, dan lembaga sosial dengan struktur SEO rapi dan performa muat cepat.",
          en: "Credible institutional portals for schools, MSMEs, and nonprofits engineered for speed and clean SEO.",
        },
      },
      {
        name: { id: "Sistem Akademik & Operasional", en: "Academic & Operational Systems" },
        desc: {
          id: "Platform PPDB online, CBT, monitoring ibadah & konsumsi santri, HRIS kepegawaian, inventaris, serta manajemen kas.",
          en: "Admissions, CBT assessments, boarding-school tracking, HRIS, inventory, and cash-flow control systems.",
        },
      },
      {
        name: { id: "Pemeliharaan & Evolusi Sistem", en: "System Evolution & Maintenance" },
        desc: {
          id: "Pembaruan fitur berkala, penanganan bug cepat, dan penyesuaian modul seiring pertumbuhan organisasi.",
          en: "Continuous feature updates, rapid fixes, and modular expansion as your organization scales.",
        },
      },
    ],
    fits: [
      { id: "Sekolah, Madrasah & Pesantren", en: "Schools & Islamic Boarding Schools" },
      { id: "UMKM dengan alur operasional khusus", en: "MSMEs needing tailored workflows" },
      { id: "Yayasan, DKM & Lembaga Amil Zakat", en: "Foundations & Zakat Institutions" },
    ],
    deliverables: [
      { id: "Dokumen analisis kebutuhan & arsitektur sistem", en: "Requirements brief & system architecture" },
      { id: "Aplikasi web siap produksi & teruji", en: "Production-tested web application" },
      { id: "Dokumentasi teknis & pelatihan operator", en: "Technical documentation & operator training" },
    ],
    codeSnippetTitle: "system-blueprint.json",
    codeSnippet: `{
  "service": "custom-system-development",
  "modules": ["portal-publik", "ppdb-online", "siakad", "dashboard-yayasan"],
  "delivery": "7-stage collaborative workflow",
  "support": "continuous-technical-support"
}`,
  },
  {
    num: "02",
    slug: "it-training-development",
    title: {
      id: "IT Training & Development",
      en: "IT Training & Development",
    },
    shortTitle: { id: "Pelatihan IT & AI", en: "IT & AI Training" },
    tagline: {
      id: "Menutup kesenjangan adopsi agar teknologi benar-benar dipakai tim Anda di lapangan.",
      en: "Closing adoption gaps so your staff actually run every system smoothly.",
    },
    summary: {
      id: "Investasi digital gagal ketika staf kembali bekerja manual. Kami melatih guru, admin, dan staf operasional menguasai pemanfaatan AI serta SOP sistem baru melalui praktik langsung berbasis tugas harian mereka.",
      en: "Digital investments fail when staff revert to spreadsheets. We train teachers, admins, and operations teams on applied AI and new system SOPs through hands-on daily workflow workshops.",
    },
    subItems: [
      {
        name: { id: "Pelatihan AI Terapan (AI Training)", en: "Applied AI Productivity Training" },
        desc: {
          id: "Pemanfaatan kecerdasan buatan untuk penyusunan materi ajar, ringkasan administrasi, dan efisiensi kerja harian.",
          en: "Applied AI workshops for lesson preparation, admin summaries, and daily operational productivity.",
        },
      },
      {
        name: { id: "Pelatihan Operator Sistem (System Training)", en: "Hands-On System Onboarding" },
        desc: {
          id: "Pendampingan intensif penggunaan aplikasi yang dibangun DSKR agar transisi menuju sistem berjalan mulus.",
          en: "Hands-on operator onboarding for systems engineered by DSKR to prevent manual fallbacks.",
        },
      },
    ],
    fits: [
      { id: "Guru, pembina asrama & tata usaha", en: "Teachers, mentors & school administrators" },
      { id: "Tim admin, gudang & operasional UMKM", en: "MSME admin, inventory & ops teams" },
      { id: "Pengelola program lembaga filantropi", en: "Nonprofit program coordinators" },
    ],
    deliverables: [
      { id: "Kurikulum praktik sesuai peran pengguna", en: "Role-specific workshop curriculum" },
      { id: "Sesi praktik langsung & evaluasi operator", en: "Live hands-on session & readiness check" },
      { id: "Panduan ringkas & dokumen SOP operasional", en: "Quick-reference SOP & operator guide" },
    ],
    codeSnippetTitle: "training-curriculum.yaml",
    codeSnippet: `track: "AI & System Adoption"
audience: ["Guru & Staf", "Operator UMKM", "Admin Yayasan"]
sessions:
  - AI Productivity & Prompt Workflow
  - System Handover & Daily SOP Practice`,
  },
  {
    num: "03",
    slug: "it-infrastructure",
    title: {
      id: "IT Infrastructure",
      en: "IT Infrastructure",
    },
    shortTitle: { id: "Infrastruktur IT", en: "IT Infrastructure" },
    tagline: {
      id: "Menghilangkan jaringan lambat, titik buta Wi-Fi, dan celah keamanan akses.",
      en: "Eliminating slow networks, Wi-Fi dead zones, and unguarded access points.",
    },
    summary: {
      id: "Jaringan tidak stabil dan kabel berantakan melumpuhkan produktivitas harian. Kami merancang topologi LAN/Wi-Fi, segmentasi VLAN, firewall, CCTV, hingga server lokal yang rapi, berlabel, dan siap beroperasi jangka panjang.",
      en: "Unstable networks stall daily operations. We architect LAN/Wi-Fi coverage, VLAN segmentation, firewall hardening, CCTV surveillance, and on-premise servers with labeled cabling and maintenance discipline.",
    },
    subItems: [
      {
        name: { id: "Arsitektur Jaringan (LAN & Wi-Fi)", en: "LAN & Wi-Fi Architecture" },
        desc: {
          id: "Perencanaan jangkauan, penataan jalur kabel rapi, dan optimasi konektivitas antargedung.",
          en: "Structured cabling, coverage planning, and reliable multi-building connectivity.",
        },
      },
      {
        name: { id: "CCTV & Sistem Pengawasan", en: "CCTV & Area Surveillance" },
        desc: {
          id: "Pengadaan, instalasi kamera, dan konfigurasi NVR terpusat untuk keamanan area operasional.",
          en: "End-to-end IP-CCTV deployment and centralized NVR monitoring setup.",
        },
      },
      {
        name: { id: "Infrastruktur Server Lokal", en: "On-Premise Server Infrastructure" },
        desc: {
          id: "Instalasi server fisik, virtualisasi internal, dan manajemen penyimpanan terpusat.",
          en: "On-premise server provisioning, virtualization, and shared storage control.",
        },
      },
      {
        name: { id: "Pemeliharaan Berkala (IT Maintenance)", en: "Preventive IT Maintenance" },
        desc: {
          id: "Inspeksi rutin, pembersihan konfigurasi, dan perbaikan cepat saat terjadi kendala fisik.",
          en: "Preventive inspections and rapid troubleshooting for hardware and network faults.",
        },
      },
      {
        name: { id: "Keamanan Jaringan (Network Security)", en: "VLAN & Firewall Security" },
        desc: {
          id: "Segmentasi akses berbasis VLAN, kebijakan firewall, dan penyaringan trafik mencurigakan.",
          en: "VLAN access isolation, firewall policies, and traffic filtering controls.",
        },
      },
    ],
    fits: [
      { id: "Sekolah & pesantren multi-gedung", en: "Multi-building schools & campuses" },
      { id: "Kantor operasional & cabang UMKM", en: "Growing business offices & branches" },
      { id: "Pusat layanan & gudang logistik", en: "Service hubs & warehouses" },
    ],
    deliverables: [
      { id: "Peta topologi jaringan & titik akses", en: "Network topology & access-point map" },
      { id: "Instalasi rapi, pelabelan kabel & port", en: "Labeled cabling & documented ports" },
      { id: "Jadwal pemeliharaan & baseline keamanan", en: "Maintenance schedule & security baseline" },
    ],
    codeSnippetTitle: "infra-topology.conf",
    codeSnippet: `[network]
segments = ["VLAN10-Admin", "VLAN20-Lab", "VLAN30-Guest"]
security = "Firewall + DNS Filtering + Backup Link"
surveillance = "IP-CCTV + NVR Redundant"`,
  },
  {
    num: "04",
    slug: "hardware-procurement",
    title: {
      id: "Hardware Procurement",
      en: "Hardware Procurement",
    },
    shortTitle: { id: "Pengadaan Hardware", en: "Hardware" },
    tagline: {
      id: "Mencegah salah beli spesifikasi atau pemborosan anggaran perangkat kerja dan ruang kelas.",
      en: "Preventing mismatched specs and wasted IT budgets across offices and classrooms.",
    },
    summary: {
      id: "Pengadaan perangkat keras berbasis evaluasi beban kerja nyata—mulai dari workstation, server fisik, perangkat jaringan, hingga interactive smartboard bergaransi resmi yang datang terkonfigurasi dan siap pakai.",
      en: "Workload-calibrated IT hardware procurement—from workstations and rack servers to networking gear and smartboards delivered pre-configured and warranty-backed.",
    },
    subItems: [
      {
        name: { id: "Perangkat Komputasi Kerja", en: "Computing Workstations & Laptops" },
        desc: {
          id: "Komputer desktop, laptop admin, dan workstation dengan rasio performa-harga terukur.",
          en: "Desktops, staff laptops, and workstations matched to real workload profiles.",
        },
      },
      {
        name: { id: "Server & Penyimpanan Data", en: "Servers & NAS Storage" },
        desc: {
          id: "Server rack/tower, NAS backup lokal, serta komponen penyimpanan berkeandalan tinggi.",
          en: "Physical rack/tower servers, NAS units, and redundant storage drives.",
        },
      },
      {
        name: { id: "Perangkat Jaringan Enterprise", en: "Enterprise Networking Gear" },
        desc: {
          id: "Router, managed switch, access point, dan perlengkapan rak jaringan terstandar.",
          en: "Routers, managed switches, enterprise access points, and rack gear.",
        },
      },
      {
        name: { id: "Perangkat Keamanan Fisik", en: "Physical Security Hardware" },
        desc: {
          id: "Kamera CCTV, unit NVR/DVR, dan perangkat pencatatan pengawasan area.",
          en: "IP/analog cameras, NVRs, DVRs, and physical access hardware.",
        },
      },
      {
        name: { id: "Periferal & Perlengkapan Kantor", en: "Office Peripherals & Monitors" },
        desc: {
          id: "Printer, scanner dokumen, monitor kerja, dan perangkat penunjang administrasi.",
          en: "Printers, high-speed scanners, monitors, and daily office peripherals.",
        },
      },
      {
        name: { id: "Teknologi Kelas Digital", en: "Smart Classroom Technology" },
        desc: {
          id: "Proyektor, smart board, dan interactive flat panel untuk pembelajaran modern.",
          en: "Projectors, smart boards, and interactive classroom flat panels.",
        },
      },
      {
        name: { id: "Daya Cadangan & Pelengkap", en: "UPS Backup & Server Racks" },
        desc: {
          id: "UPS pelindung lonjakan listrik, rack server, dan manajemen kelistrikan ruang IT.",
          en: "UPS backup power units, cabinets, and power distribution equipment.",
        },
      },
    ],
    fits: [
      { id: "Laboratorium komputer & ruang kelas digital", en: "Computer labs & smart classrooms" },
      { id: "Peremajaan perangkat kantor & admin", en: "Office & administrative upgrades" },
      { id: "Pembangunan ruang server internal", en: "In-house server room builds" },
    ],
    deliverables: [
      { id: "Matriks perbandingan spesifikasi & RAB unit", en: "Spec sheet & unit cost comparison" },
      { id: "Pengadaan perangkat bergaransi resmi", en: "Official warranty-backed delivery" },
      { id: "Konfigurasi awal & uji fungsi di lokasi", en: "On-site setup & acceptance test" },
    ],
    codeSnippetTitle: "procurement-bom.csv",
    codeSnippet: `item,category,status
Workstation & Laptop,Computing Devices,Ready-to-deploy
NAS & Rack Server,Server & Storage,Configured
Interactive Flat Panel,Educational Technology,Installed`,
  },
  {
    num: "05",
    slug: "domain-hosting",
    title: {
      id: "Domain & Hosting",
      en: "Domain & Hosting",
    },
    shortTitle: { id: "Domain & Hosting", en: "Domain & Hosting" },
    tagline: {
      id: "Menjaga identitas resmi institusi, performa cloud VPS, dan keamanan email bisnis tanpa henti.",
      en: "Securing official institutional domains, cloud VPS speed, and branded email reliability.",
    },
    summary: {
      id: "Mengamankan nama domain resmi (.sch.id, .or.id, .co.id), migrasi server lama tanpa gangguan operasional, sertifikat HTTPS otomatis, hingga konfigurasi email institusi dengan kontrol akses tetap dimiliki klien.",
      en: "Full stewardship of official domains, zero-downtime migrations, cloud VPS provisioning, HTTPS encryption, and SPF/DKIM institutional email—with credentials always owned by the client.",
    },
    subItems: [
      {
        name: { id: "Registrasi Domain Resmi", en: "Official Domain Stewardship" },
        desc: {
          id: "Pengurusan domain pendidikan, yayasan, dan bisnis (.sch.id, .or.id, .co.id, .id) beserta DNS rapi.",
          en: "Official institutional domain registration, renewal, and structured DNS setup.",
        },
      },
      {
        name: { id: "Web Hosting Terkelola", en: "Managed Web Hosting" },
        desc: {
          id: "Layanan hosting ringan berkecepatan tinggi untuk website profil dan portal informasi.",
          en: "Managed high-speed hosting tuned for official portals and company websites.",
        },
      },
      {
        name: { id: "Cloud Hosting & VPS", en: "Cloud Hosting & VPS" },
        desc: {
          id: "Server virtual dengan sumber daya terisolasi yang siap menahan lonjakan trafik seperti masa PPDB.",
          en: "Dedicated-resource cloud VPS scaled for seasonal admissions and app peaks.",
        },
      },
      {
        name: { id: "Email Resmi Institusi", en: "Institutional Branded Email" },
        desc: {
          id: "Alamat email profesional berdomain resmi lengkap dengan proteksi SPF dan DKIM.",
          en: "Branded organizational email configured with SPF/DKIM deliverability records.",
        },
      },
      {
        name: { id: "Sertifikat Keamanan SSL", en: "Automated SSL/TLS Security" },
        desc: {
          id: "Enkripsi koneksi HTTPS otomatis guna menjaga kredibilitas dan keamanan pertukaran data.",
          en: "Automated TLS/SSL encryption keeping every user session verified.",
        },
      },
      {
        name: { id: "Pemeliharaan & Backup Rutin", en: "Managed Backups & Monitoring" },
        desc: {
          id: "Pemantauan ketersediaan server, pembaruan keamanan, dan pencadangan data terjadwal.",
          en: "Uptime monitoring, security patching, and automated backup verification.",
        },
      },
      {
        name: { id: "Migrasi Website & Server", en: "Zero-Downtime Migrations" },
        desc: {
          id: "Pemindahan file, database, dan DNS dari penyedia lama secara bersih tanpa kehilangan data.",
          en: "Clean zero-loss migrations across legacy hosts and cloud servers.",
        },
      },
    ],
    fits: [
      { id: "Institusi yang pindah dari hosting lambat/bermasalah", en: "Organizations migrating legacy hosts" },
      { id: "Sekolah & yayasan yang butuh email resmi", en: "Schools & nonprofits needing branded mail" },
      { id: "Aplikasi web dengan lonjakan trafik musiman", en: "Apps with seasonal registration spikes" },
    ],
    deliverables: [
      { id: "Domain & DNS terverifikasi SPF/DKIM", en: "Verified DNS with SPF/DKIM" },
      { id: "Hosting/VPS aktif beserta backup terjadwal", en: "Active server, SSL & scheduled backups" },
      { id: "Serah terima penuh akun & kredensial milik klien", en: "Client-owned credential handover" },
    ],
    codeSnippetTitle: "dns-hosting-stack.json",
    codeSnippet: `{
  "domain": "institusi.sch.id",
  "ssl": "TLS 1.3 Auto-Renew",
  "email": "admin@institusi.sch.id",
  "backup": "Daily automated snapshot"
}`,
  },
  {
    num: "06",
    slug: "ai-integration-api",
    title: {
      id: "AI Integration & API Solutions",
      en: "AI Integration & API Solutions",
    },
    shortTitle: { id: "AI & Otomasi API", en: "AI & API" },
    tagline: {
      id: "Memotong bottleneck tanya-jawab berulang dan menyatukan sistem yang sebelumnya terpisah.",
      en: "Eliminating repetitive admin bottlenecks and connecting siloed software systems.",
    },
    summary: {
      id: "Kami menghadirkan kecerdasan buatan yang terikat ketat pada SOP resmi lembaga—bukan AI asal jawab—serta membangun API penghubung antaraplikasi pembayaran, database, dan notifikasi operasional.",
      en: "We deploy AI assistants strictly grounded in your verified institutional SOPs—never guesswork—alongside custom API pipelines unifying payments, databases, and notifications.",
    },
    subItems: [
      {
        name: { id: "Integrasi AI ke Aplikasi", en: "Applied AI App Integration" },
        desc: {
          id: "Menambahkan kemampuan ringkasan, klasifikasi, atau asisten cerdas langsung ke sistem yang sudah ada.",
          en: "Embedding summarization, classification, and smart assistants into existing apps.",
        },
      },
      {
        name: { id: "Chatbot & Asisten Informasi", en: "24/7 AI Service Assistants" },
        desc: {
          id: "Layanan jawab otomatis 24/7 untuk informasi PPDB, layanan pelanggan, maupun helpdesk internal.",
          en: "24/7 automated information assistants for admissions, support, and internal helpdesks.",
        },
      },
      {
        name: { id: "Otomasi Alur Kerja", en: "Workflow & Alert Automation" },
        desc: {
          id: "Memangkas tugas administratif berulang seperti notifikasi status, rekap formulir, dan sinkronisasi data.",
          en: "Automating repetitive notifications, form intake routing, and status updates.",
        },
      },
      {
        name: { id: "Pengembangan API Custom", en: "Custom API Engineering" },
        desc: {
          id: "Membangun antarmuka pertukaran data terstruktur yang aman dan terdokumentasi antarlayanan.",
          en: "Engineering structured, access-controlled REST/GraphQL API endpoints.",
        },
      },
      {
        name: { id: "Integrasi Pihak Ketiga", en: "Third-Party System Sync" },
        desc: {
          id: "Menghubungkan sistem internal dengan payment gateway, WhatsApp API, maupun aplikasi mitra.",
          en: "Connecting payment gateways, messaging APIs, and external databases.",
        },
      },
      {
        name: { id: "AI Knowledge Base Internal", en: "SOP-Grounded AI Knowledge Base" },
        desc: {
          id: "Pencarian jawaban instan berbasis arsip dokumen SOP, panduan akademik, dan regulasi lembaga.",
          en: "Document-grounded internal search across institutional SOPs and handbooks.",
        },
      },
      {
        name: { id: "Pemrosesan Dokumen Cerdas", en: "Intelligent Document Extraction" },
        desc: {
          id: "Ekstraksi serta pengelompokan data formulir dan dokumen administratif secara terstruktur.",
          en: "Structured AI data extraction and classification from operational forms.",
        },
      },
    ],
    fits: [
      { id: "Tim admin dengan ratusan pertanyaan berulang (PPDB/CS)", en: "Teams handling repetitive inquiry spikes" },
      { id: "Organisasi yang ingin menyatukan aplikasi terpisah", en: "Organizations unifying siloed tools" },
      { id: "Usaha yang ingin memangkas input data manual berulang", en: "Businesses reducing duplicate manual entry" },
    ],
    deliverables: [
      { id: "Endpoint API terstruktur & dokumentasi lengkap", en: "Documented API endpoints & schema" },
      { id: "Asisten AI terkurasi berbasis dokumen resmi", en: "Curated document-grounded AI assistant" },
      { id: "Kontrol batas akses, logging & guardrail jawaban", en: "Access guardrails, logging & quota control" },
    ],
    codeSnippetTitle: "knowledge-query.ts",
    codeSnippet: `const answer = await dskrAI.queryKnowledgeBase({
  corpus: "sop-ppdb-dan-akademik-2026",
  question: "Jadwal daftar ulang santri baru?",
  citeSources: true,
});`,
  },
  {
    num: "07",
    slug: "server-colocation",
    title: {
      id: "Server Colocation",
      en: "Server Colocation",
    },
    shortTitle: { id: "Server Colocation", en: "Colocation" },
    tagline: {
      id: "Menempatkan server fisik Anda di pusat data berdaya cadang agar bebas risiko padam kantor.",
      en: "Placing physical servers in redundant partner data centers beyond office power risks.",
    },
    summary: {
      id: "Ruang kantor biasa rentan padam listrik, panas berlebih, dan gangguan akses fisik. Melalui kerja sama pusat data mitra, kami menampung perangkat server milik Anda dengan pendinginan presisi, pemantauan aktif, dan dukungan Remote Hands.",
      en: "Standard office closets expose critical servers to outages and heat. Through partner data centers, we house your server hardware with redundant power, precision cooling, active health checks, and Remote Hands support.",
    },
    subItems: [
      {
        name: { id: "Penempatan Server Colocation", en: "Physical Server Colocation" },
        desc: {
          id: "Penempatan perangkat server milik institusi Anda pada rak fasilitas pusat data mitra tepercaya.",
          en: "Dedicated housing for client-owned server hardware in partner data center facilities.",
        },
      },
      {
        name: { id: "Alokasi Ruang Rack", en: "Dedicated Rack Unit Space" },
        desc: {
          id: "Pilihan ruang 1U, 2U, 4U, hingga half/full rack sesuai ukuran sasis perangkat.",
          en: "Flexible 1U/2U/4U or dedicated rack unit allocations matched to chassis size.",
        },
      },
      {
        name: { id: "Daya Cadangan & Pendinginan", en: "Redundant Power & Cooling" },
        desc: {
          id: "Pasokan listrik tercadang dan sistem tata udara presisi 24 jam standar pusat data.",
          en: "Redundant power feeds and precision data-center HVAC cooling.",
        },
      },
      {
        name: { id: "Konektivitas Jaringan Stabil", en: "High-Availability Uplinks" },
        desc: {
          id: "Akses uplink pusat data dengan IP publik terdedikasi dan kestabilan trafik tinggi.",
          en: "High-availability network uplinks with dedicated public IP allocation.",
        },
      },
      {
        name: { id: "Keamanan Akses Fisik", en: "24/7 Physical Facility Security" },
        desc: {
          id: "Kontrol akses fisik terbatas dan pengawasan fasilitas pusat data setiap waktu.",
          en: "Strict physical access control and round-the-clock facility monitoring.",
        },
      },
      {
        name: { id: "Pemantauan Kesehatan Server", en: "Continuous Server Monitoring" },
        desc: {
          id: "Pengecekan status ketersediaan dan peringatan dini apabila terjadi anomali layanan.",
          en: "Continuous uptime tracking and proactive anomaly alerts.",
        },
      },
      {
        name: { id: "Dukungan Remote Hands", en: "On-Site Remote Hands Support" },
        desc: {
          id: "Bantuan teknis fisik langsung di lokasi rak pusat data bila server butuh intervensi perangkat keras.",
          en: "On-site physical rack intervention when hardware maintenance is required.",
        },
      },
    ],
    fits: [
      { id: "Institusi yang telah memiliki server fisik sendiri", en: "Institutions owning physical servers" },
      { id: "Sistem akademik/keuangan dengan beban trafik kritis", en: "Mission-critical apps needing steady uptime" },
      { id: "Lembaga yang ingin bebas beban listrik & AC ruang server", en: "Teams offloading office power & cooling" },
    ],
    deliverables: [
      { id: "Alokasi rack, IP publik & uplink terkonfigurasi", en: "Configured rack space, IP & uplink" },
      { id: "Sistem pemantauan aktif & jalur notifikasi", en: "Active health monitoring & alerts" },
      { id: "Prosedur Remote Hands & eskalasi teknis", en: "Remote Hands & escalation protocol" },
    ],
    codeSnippetTitle: "colocation-spec.yaml",
    codeSnippet: `facility: "Partner Data Center Tier"
allocation: "1U / 2U / Half-Rack"
power_cooling: "Redundant Power + Precision HVAC"
support: "Monitoring + Remote Hands"`,
  },
];

export const TARGET_MARKETS = [
  {
    tier: { id: "SEKTOR PENDIDIKAN · SEKOLAH & PESANTREN", en: "EDUCATION · SCHOOLS & BOARDING CAMPUSES" },
    title: { id: "Institusi Pendidikan", en: "Educational Institutions" },
    desc: {
      id: "Dari PPDB online, ujian CBT, monitoring ibadah dan konsumsi santri, hingga produktivitas guru berbasis AI serta perangkat kelas digital.",
      en: "From admissions and CBT assessments to boarding-school monitoring, educator AI tools, and smart-classroom hardware.",
    },
    examples: ["KLASSA Edutech", "Sekolah Akhwat Shofiyyah", "CBT System", "SantriMeal AI"],
  },
  {
    tier: { id: "SEKTOR BISNIS · UMKM & KORPORASI", en: "COMMERCE · GROWING MSMEs & ENTERPRISES" },
    title: { id: "Pelaku UMKM & Usaha", en: "Growing MSMEs & Businesses" },
    desc: {
      id: "Dari website profil bisnis berkonversi tinggi, aplikasi HRIS, pengendalian stok gudang, hingga integrasi kasir dan otomasi laporan kerja.",
      en: "From credible corporate web platforms and HRIS to inventory control, POS workflows, and operational automation.",
    },
    examples: ["Panggonan Resto", "SyariahMas", "Laundry RFID", "Lextera Law Firm"],
  },
  {
    tier: { id: "SEKTOR SOSIAL · YAYASAN, LAZ & WAKAF", en: "PHILANTHROPY · FOUNDATIONS & NONPROFITS" },
    title: { id: "Lembaga Filantropi", en: "Philanthropic Institutions" },
    desc: {
      id: "Portal penghimpunan dana terpercaya, sistem administrasi DKM atau wakaf, serta penyajian laporan program yang transparan bagi donatur.",
      en: "Trusted donor portals, mosque/waqf administrative tools, and transparent program reporting systems.",
    },
    examples: ["Cinta Sedekah", "Bimbingan Islam", "KelolaDKM"],
  },
];

export type BenchmarkVisual =
  | { kind: "percent"; percent: number }
  | { kind: "level"; level: number; scale: number; band: BiText };

export interface DigitalBenchmark {
  source: string;
  period: string;
  value: string;
  unit: BiText;
  label: BiText;
  detail: BiText;
  visual: BenchmarkVisual;
  secondary?: { value: string; label: BiText };
}

/**
 * Angka konteks pasar. Setiap nilai harus bisa ditelusuri ke publikasi resminya;
 * jangan menambah angka tanpa sumber, periode, dan definisi penyebutnya.
 */
export const DIGITAL_BENCHMARKS: DigitalBenchmark[] = [
  {
    source: "APJII",
    period: "2026",
    value: "81,72%",
    unit: { id: "dari populasi", en: "of population" },
    label: { id: "Penetrasi internet nasional", en: "National internet penetration" },
    detail: {
      id: "235,26 juta jiwa terkoneksi, dari populasi sekitar 287 juta. Survei Profil Internet Indonesia, rilis Mei 2026.",
      en: "235.26 million connected people out of a population of roughly 287 million. Indonesia Internet Profile Survey, released May 2026.",
    },
    visual: { kind: "percent", percent: 81.72 },
  },
  {
    source: "IMDI · Databoks",
    period: "2025",
    value: "28,02%",
    unit: { id: "tidak tertarik", en: "uninterested" },
    label: { id: "Alasan terbesar platform digital tidak dipakai", en: "Top reason digital platforms go unused" },
    detail: {
      id: "Survei IMDI/Komdigi di 38 provinsi, lebih dari 18.000 responden individu.",
      en: "IMDI/Komdigi survey across 38 provinces, more than 18,000 individual respondents.",
    },
    visual: { kind: "percent", percent: 28.02 },
    secondary: {
      value: "17,74%",
      label: { id: "tidak paham cara memakainya", en: "do not know how to use it" },
    },
  },
  {
    source: "BRIN",
    period: "2024",
    value: "Level 2",
    unit: { id: "dari 4", en: "of 4" },
    label: { id: "Kesiapan digital UMKM", en: "MSME digital readiness" },
    detail: {
      id: "Kategori Learner, dari survei 600 UMKM di 10 provinsi. Skala kesiapan 1–4.",
      en: "Learner band, from a survey of 600 MSMEs in 10 provinces. Readiness scale 1–4.",
    },
    visual: { kind: "level", level: 2, scale: 4, band: { id: "Learner", en: "Learner" } },
  },
];

export const SECURITY_METRICS = [
  {
    value: "8,85%",
    label: {
      id: "ragu keamanan data pribadi",
      en: "unsure about personal data safety",
    },
  },
  {
    value: "5,55%",
    label: {
      id: "ragu keamanan perangkat",
      en: "unsure about device safety",
    },
  },
];

export const COMPANY_VALUES = [
  {
    num: "01",
    title: { id: "Adaptif Terhadap Konteks", en: "Contextual Adaptability" },
    desc: {
      id: "Menyesuaikan pilihan teknologi dengan kesiapan tim, tata kelola, dan anggaran riil organisasi Anda.",
      en: "Aligning technology choices with each organization's real governance, staff readiness, and budget.",
    },
  },
  {
    num: "02",
    title: { id: "Keunggulan Eksekusi", en: "Engineering Excellence" },
    desc: {
      id: "Menjaga kerapian arsitektur kode, pelabelan kabel jaringan, dokumentasi SOP, dan uji kelayakan sebelum rilis.",
      en: "Enforcing clean software architecture, structured cabling, complete SOP docs, and thorough pre-launch QA.",
    },
  },
  {
    num: "03",
    title: { id: "Kolaborasi Akuntabel", en: "Accountable Collaboration" },
    desc: {
      id: "Bekerja transparan sebagai satu tim pendamping dari sesi analisis kebutuhan hingga sistem stabil beroperasi.",
      en: "Partnering transparently from initial discovery through long-term operational stability.",
    },
  },
];

export const ADVANTAGES = [
  {
    num: "01",
    title: { id: "Satu Mitra Hulu ke Hilir", en: "One-Stop Accountability" },
    desc: {
      id: "Tujuh layanan IT menyatu di satu koordinasi tunggal—bebas risiko saling lempar antarvendor aplikasi, jaringan, dan server.",
      en: "Seven integrated IT disciplines under single-point accountability—eliminating cross-vendor friction.",
    },
  },
  {
    num: "02",
    title: { id: "Dirancang Ikuti Alur Anda", en: "Workflow-First Engineering" },
    desc: {
      id: "Setiap modul software, skema jaringan, hingga materi pelatihan dibangun mengikuti proses kerja aktual di organisasi Anda.",
      en: "Software workflows, network rules, and training modules mirror your institution's real operations.",
    },
  },
  {
    num: "03",
    title: { id: "Pendampingan Pasca-Rilis", en: "Continuous Technical Support" },
    desc: {
      id: "Hubungan kerja tidak berhenti saat serah terima: pemantauan berkala, pemeliharaan, dan koreksi cepat menjaga sistem tetap andal.",
      en: "Engagement continues beyond handover with scheduled maintenance, health checks, and rapid support.",
    },
  },
  {
    num: "04",
    title: { id: "Arsitektur Siap Bertumbuh", en: "Scalable Architecture" },
    desc: {
      id: "Fondasi database, server, dan struktur modul siap menampung lonjakan jumlah siswa, cabang bisnis, maupun program donasi.",
      en: "Database, infrastructure, and modular codebases designed to scale with students, outlets, or volume.",
    },
  },
  {
    num: "05",
    title: { id: "Skema Kerja Sama Bertahap", en: "Phased Flexible Partnership" },
    desc: {
      id: "Implementasi disusun bertahap mengikuti prioritas mendesak dan kesiapan anggaran agar dampak terasa paling cepat.",
      en: "Phased rollout roadmaps paced to your urgent priorities and institutional budget cycle.",
    },
  },
];

export const FOUNDERS: Founder[] = [
  {
    initials: "S",
    name: "Suhandi",
    role: "Managing Partner",
    bio: {
      id: "Mengawal keselarasan antara sasaran strategis lembaga atau bisnis Anda dengan peta jalan teknologi—memastikan setiap proyek berjalan terarah dan terukur.",
      en: "Aligns your institutional goals with a disciplined technology roadmap—keeping every delivery focused and accountable.",
    },
    focus: ["Strategy", "Partnerships", "Governance"],
  },
  {
    initials: "DS",
    name: "Dhayu Setiawan",
    role: "Infrastructure Partner",
    bio: {
      id: "Merancang arsitektur jaringan, virtualisasi server, keamanan akses, hingga penempatan colocation agar sistem produksi tetap stabil saat puncak trafik.",
      en: "Architects resilient networks, server virtualization, firewall controls, and colocation readiness for peak workloads.",
    },
    focus: ["Network", "Proxmox & Server", "Colocation"],
  },
  {
    initials: "KS",
    name: "Kevin Sanjaya",
    role: "Software Development Partner",
    bio: {
      id: "Memimpin perancangan aplikasi custom, integrasi API lintas platform, serta penerapan AI praktis yang memangkas beban kerja administratif berulang.",
      en: "Leads custom full-stack engineering, cross-platform API pipelines, and applied AI eliminating manual bottlenecks.",
    },
    focus: ["Web & Apps", "API Systems", "AI Engineering"],
  },
  {
    initials: "RA",
    name: "Ridwan Anjasmara",
    role: "Technical Partner",
    bio: {
      id: "Memastikan instalasi perangkat keras, CCTV, kelas digital, dan pelatihan operator di lokasi berjalan rapi serta langsung siap pakai sejak hari pertama.",
      en: "Ensures on-site hardware deployments, CCTV networks, smart classrooms, and operator training work smoothly from day one.",
    },
    focus: ["Deployment", "Hardware & CCTV", "Tech Support"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: { id: "01 · Konsultasi Kebutuhan", en: "01 · Discovery Consultation" },
    desc: {
      id: "Sesi pemetaan awal untuk menggali hambatan operasional, kondisi lapangan, serta target hasil yang ingin dicapai.",
      en: "Initial discovery conversation mapping operational pain points, site environment, and target outcomes.",
    },
  },
  {
    step: "02",
    title: { id: "02 · Analisis Spesifikasi", en: "02 · Requirement Analysis" },
    desc: {
      id: "Penyusunan spesifikasi teknis, pemetaan pengguna, dan rekomendasi arsitektur solusi yang proporsional.",
      en: "Technical specification, user-role mapping, and right-sized architecture design.",
    },
  },
  {
    step: "03",
    title: { id: "03 · Proposal & Kesepakatan", en: "03 · Proposal & Agreement" },
    desc: {
      id: "Dokumen penawaran tertulis berisi rincian deliverables, jadwal pengerjaan realistis, dan struktur investasi transparan.",
      en: "Written proposal specifying concrete deliverables, realistic milestones, and transparent scope terms.",
    },
  },
  {
    step: "04",
    title: { id: "04 · Pengembangan & Implementasi", en: "04 · Build & Implementation" },
    desc: {
      id: "Pengerjaan kode aplikasi, konfigurasi server/jaringan, pengadaan perangkat, hingga integrasi antarsistem.",
      en: "Iterative engineering, server and network setup, hardware sourcing, and system integration.",
    },
  },
  {
    step: "05",
    title: { id: "05 · Pengujian & Uji Terima", en: "05 · QA & Acceptance Testing" },
    desc: {
      id: "Pengujian fungsional, keamanan akses, serta verifikasi bersama perwakilan klien terhadap seluruh spesifikasi.",
      en: "Functional QA, security checks, and joint client verification against agreed specifications.",
    },
  },
  {
    step: "06",
    title: { id: "06 · Pelatihan & Serah Terima", en: "06 · Training & Handover" },
    desc: {
      id: "Workshop praktik operator, penyerahan buku panduan SOP, serta serah terima penuh seluruh akses kepemilikan klien.",
      en: "Live operator workshops, SOP documentation handover, and full credential ownership transfer.",
    },
  },
  {
    step: "07",
    title: { id: "07 · Dukungan Berkelanjutan", en: "07 · Continuous Support" },
    desc: {
      id: "Pemeliharaan preventif, pemantauan server berkala, dukungan teknis saat operasional berjalan, serta pengembangan bertahap.",
      en: "Preventive maintenance, regular server health checks, live support, and iterative enhancements.",
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "01",
    name: "KLASSA Edutech",
    url: "https://klassa-edutech.com/",
    domain: "klassa-edutech.com",
    image: "/images/portfolio/01.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Sistem produktivitas guru dan pembelajaran berbasis kecerdasan buatan (AI).",
      en: "AI-powered educator productivity and teaching workflow platform.",
    },
  },
  {
    id: "02",
    name: "Lextera Law Firm",
    url: "https://lexteralawfirm.id/",
    domain: "lexteralawfirm.id",
    image: "/images/portfolio/02.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website profil profesional untuk firma hukum dengan navigasi layanan terstruktur.",
      en: "Corporate web presence for a law firm with structured practice areas.",
    },
  },
  {
    id: "03",
    name: "HRIS Zamzami",
    url: "https://hris.zamzami.or.id/login",
    domain: "hris.zamzami.or.id",
    image: "/images/portfolio/03.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Sistem informasi manajemen sumber daya manusia dan administrasi kepegawaian.",
      en: "Human resource information system for staff administration.",
    },
    contributor: true,
  },
  {
    id: "04",
    name: "Sekolah Akhwat Shofiyyah",
    url: "https://sekolahakhwatshofiyyah.sch.id/",
    domain: "sekolahakhwatshofiyyah.sch.id",
    image: "/images/portfolio/04.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Website resmi institusi pendidikan untuk informasi akademik dan penerimaan siswa.",
      en: "Official school portal for academic information and student admissions.",
    },
  },
  {
    id: "05",
    name: "CBT System",
    url: "https://cbt-system-9p8.pages.dev/",
    domain: "cbt-system-9p8.pages.dev",
    image: "/images/portfolio/05.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Platform ujian berbasis komputer (Computer Based Test) untuk evaluasi akademik.",
      en: "Computer-based testing platform for digital student assessments.",
    },
  },
  {
    id: "06",
    name: "SantriMeal AI",
    url: "https://santrimeal-ai.pages.dev/",
    domain: "santrimeal-ai.pages.dev",
    image: "/images/portfolio/06.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Sistem pengelolaan konsumsi dan perencanaan gizi santri di pondok pesantren.",
      en: "Boarding-school meal planning and student consumption management system.",
    },
  },
  {
    id: "07",
    name: "SholTrack",
    url: "https://sholtrack.pages.dev/",
    domain: "sholtrack.pages.dev",
    image: "/images/portfolio/07.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Sistem monitoring pembiasaan ibadah santri terstruktur untuk pembina asrama.",
      en: "Student worship activity tracking dashboard for boarding mentors.",
    },
  },
  {
    id: "08",
    name: "SISQUR",
    url: "https://sisqur.pages.dev/",
    domain: "sisqur.pages.dev",
    image: "/images/portfolio/08.webp",
    category: "edtech",
    categoryLabel: { id: "Educational Technology", en: "Educational Technology" },
    summary: {
      id: "Sistem informasi pendidikan dan capaian tahfidz untuk lembaga Al-Qur'an.",
      en: "Education information and Quran memorization progress platform.",
    },
  },
  {
    id: "09",
    name: "Recruitment Zamzami",
    url: "https://recruitment.zamzami.or.id/",
    domain: "recruitment.zamzami.or.id",
    image: "/images/portfolio/09.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Portal rekrutmen dan seleksi kandidat secara daring untuk institusi.",
      en: "Online candidate intake and recruitment pipeline portal.",
    },
  },
  {
    id: "10",
    name: "Inventaris HaramainKU",
    url: "https://inventaris.haramainku.co.id/login",
    domain: "inventaris.haramainku.co.id",
    image: "/images/portfolio/10.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Sistem pencatatan stok, aset, dan pergerakan barang operasional.",
      en: "Operational stock, asset tracking, and inventory workflow app.",
    },
  },
  {
    id: "11",
    name: "KelolaDKM",
    url: "https://keloladkm.pages.dev/",
    domain: "keloladkm.pages.dev",
    image: "/images/portfolio/11.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Sistem manajemen operasional, agenda, dan administrasi Dewan Kemakmuran Masjid.",
      en: "Mosque management dashboard for schedules, treasury, and administration.",
    },
  },
  {
    id: "12",
    name: "Laundry RFID",
    url: "https://laundry-rfid.pages.dev/",
    domain: "laundry-rfid.pages.dev",
    image: "/images/portfolio/12.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Sistem pelacakan cucian berbasis RFID untuk efisiensi operasional asrama dan usaha.",
      en: "RFID-assisted laundry tracking platform for campuses and businesses.",
    },
  },
  {
    id: "13",
    name: "Sistem Penerimaan Paket",
    url: "https://sistem-penerimaan-paket-satpam.pages.dev/",
    domain: "sistem-penerimaan-paket-satpam.pages.dev",
    image: "/images/portfolio/13.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Aplikasi pencatatan penerimaan paket oleh petugas keamanan asrama atau gedung.",
      en: "Front-gate package logging system for security and dormitories.",
    },
  },
  {
    id: "14",
    name: "KWH Monitoring",
    url: "https://kwhmonitoring.edgeone.dev/",
    domain: "kwhmonitoring.edgeone.dev",
    image: "/images/portfolio/14.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Dashboard pemantauan pemakaian daya listrik antarunit secara terpusat.",
      en: "Centralized electricity consumption monitoring dashboard.",
    },
  },
  {
    id: "15",
    name: "Klinik Pratama ANF",
    url: "https://klinikpratamaanf.edgeone.dev/",
    domain: "klinikpratamaanf.edgeone.dev",
    image: "/images/portfolio/15.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Aplikasi layanan digital dan informasi operasional untuk klinik kesehatan.",
      en: "Digital service portal and operations interface for a primary clinic.",
    },
  },
  {
    id: "16",
    name: "Aplikasi Nuxt",
    url: "https://nuxt-flame.vercel.app/",
    domain: "nuxt-flame.vercel.app",
    image: "/images/portfolio/16.webp",
    category: "enterprise",
    categoryLabel: { id: "Enterprise & Management", en: "Enterprise & Management" },
    summary: {
      id: "Antarmuka aplikasi web modern berbasis Nuxt untuk manajemen internal.",
      en: "Modern Nuxt-powered web application interface for internal operations.",
    },
  },
  {
    id: "17",
    name: "Panggonan Resto",
    url: "https://panggonanresto.com/",
    domain: "panggonanresto.com",
    image: "/images/portfolio/17.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website resmi restoran menampilkan menu, cerita merek, dan reservasi pengunjung.",
      en: "Hospitality website showcasing culinary menus, brand story, and reservations.",
    },
  },
  {
    id: "18",
    name: "Homie Cozie",
    url: "https://homie-cozie.pages.dev/",
    domain: "homie-cozie.pages.dev",
    image: "/images/portfolio/18.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website komersial untuk etalase produk hunian dan layanan pelanggan.",
      en: "Commercial product showcase website for living and lifestyle goods.",
    },
  },
  {
    id: "19",
    name: "Pictum Coffee",
    url: "https://pictumcoffe.edgeone.dev/",
    domain: "pictumcoffe.edgeone.dev",
    image: "/images/portfolio/19.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website kuliner kedai kopi dengan katalog sajian dan identitas visual modern.",
      en: "Specialty coffee shop web presence with curated menu showcase.",
    },
  },
  {
    id: "20",
    name: "SyariahMas",
    url: "https://syariahmas.com/",
    domain: "syariahmas.com",
    image: "/images/portfolio/20.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website bisnis perdagangan emas berbasis prinsip syariah.",
      en: "Sharia-compliant gold trading business website.",
    },
  },
  {
    id: "21",
    name: "HaramainKU",
    url: "https://haramainku.co.id/",
    domain: "haramainku.co.id",
    image: "/images/portfolio/21.webp",
    category: "business",
    categoryLabel: { id: "Website & Business", en: "Website & Business" },
    summary: {
      id: "Website layanan perjalanan dan informasi paket umrah terpadu.",
      en: "Travel agency website with structured package information.",
    },
    contributor: true,
  },
  {
    id: "22",
    name: "Cinta Sedekah",
    url: "https://cintasedekah.org/",
    domain: "cintasedekah.org",
    image: "/images/portfolio/22.webp",
    category: "philanthropy",
    categoryLabel: { id: "Philanthropy & Social", en: "Philanthropy & Social" },
    summary: {
      id: "Website resmi lembaga filantropi untuk edukasi program sosial dan penghimpunan donasi.",
      en: "Philanthropic foundation portal supporting social programs and fundraising.",
    },
    contributor: true,
  },
  {
    id: "23",
    name: "Bimbingan Islam",
    url: "https://bimbinganislam.com/",
    domain: "bimbinganislam.com",
    image: "/images/portfolio/23.webp",
    category: "philanthropy",
    categoryLabel: { id: "Philanthropy & Social", en: "Philanthropy & Social" },
    summary: {
      id: "Portal edukasi dan dakwah publik dengan arsip materi terstruktur.",
      en: "Public education and community learning portal with structured archives.",
    },
    contributor: true,
  },
  {
    id: "24",
    name: "Viko Agent",
    url: "https://vikoagent.xyz/",
    domain: "vikoagent.xyz",
    image: "/images/portfolio/24.webp",
    category: "emerging",
    categoryLabel: { id: "AI & Emerging Tech", en: "AI & Emerging Tech" },
    summary: {
      id: "Eksplorasi platform AI Agent dan automasi ekosistem digital terdesentralisasi.",
      en: "Autonomous AI agent and decentralized workflow exploration platform.",
    },
  },
  {
    id: "25",
    name: "Orven",
    url: "https://www.useorvent.xyz/",
    domain: "useorvent.xyz",
    image: "/images/portfolio/25.webp",
    category: "emerging",
    categoryLabel: { id: "AI & Emerging Tech", en: "AI & Emerging Tech" },
    summary: {
      id: "Arsitektur web untuk produk infrastruktur keamanan pasca-kuantum.",
      en: "Product site for post-quantum security infrastructure.",
    },
  },
  {
    id: "26",
    name: "ArcumPool",
    url: "https://arcumpool.xyz/",
    domain: "arcumpool.xyz",
    image: "/images/portfolio/26.webp",
    category: "emerging",
    categoryLabel: { id: "AI & Emerging Tech", en: "AI & Emerging Tech" },
    summary: {
      id: "Antarmuka web untuk layanan infrastruktur pool dan komputasi terdistribusi.",
      en: "Web interface for distributed pool infrastructure.",
    },
  },
  {
    id: "27",
    name: "AvenorFi",
    url: "https://www.avenorfi.xyz/",
    domain: "avenorfi.xyz",
    image: "/images/portfolio/27.webp",
    category: "emerging",
    categoryLabel: { id: "AI & Emerging Tech", en: "AI & Emerging Tech" },
    summary: {
      id: "Platform antarmuka teknologi finansial modern berorientasi transparansi.",
      en: "Modern fintech interface built for real-time transparency.",
    },
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      id: "Apakah DSKR bisa mengerjakan software sekaligus infrastruktur dan hardware?",
      en: "Can DSKR deliver software, network infrastructure, and hardware in one project?",
    },
    a: {
      id: "Ya. Ketujuh lini layanan DSKR berada di bawah koordinasi satu tim pendiri—mencakup aplikasi custom, pengadaan perangkat, penataan jaringan, hingga pelatihan staf—sehingga institusi tidak menanggung risiko saling lempar antarvendor.",
      en: "Yes. All seven service lines operate under one accountable founding team—covering custom software, hardware procurement, network setup, and staff training—eliminating cross-vendor friction.",
    },
  },
  {
    q: {
      id: "Bagaimana skema biaya dan penentuan ruang lingkup di DSKR?",
      en: "How does DSKR structure scope, timelines, and pricing?",
    },
    a: {
      id: "Kami menerapkan kemitraan bertahap. Setelah sesi pemetaan kebutuhan dan analisis spesifikasi (Tahap 01–02), Anda menerima proposal tertulis berisi rincian deliverables, jadwal pengerjaan, dan penawaran investasi sebelum mengambil keputusan.",
      en: "We follow a phased partnership model. After discovery and requirement analysis (Stages 01–02), you receive a formal written scope, milestone schedule, and investment breakdown before any commitment.",
    },
  },
  {
    q: {
      id: "Apakah 27 portofolio yang ditampilkan merupakan proyek resmi badan usaha DSKR?",
      en: "Are the 27 showcased projects corporate DSKR contracts or founder track records?",
    },
    a: {
      id: "Kami menyampaikannya secara transparan: seluruh 27 karya yang ditautkan merupakan rekam jejak profesional serta kontribusi individu para pendiri DSKR. Proyek dengan peran kolaborasi/kontributor turut ditandai secara eksplisit.",
      en: "To keep attribution completely transparent, all 27 live links represent the individual professional track records and contributions of DSKR's founders. Collaborative contributions are labeled explicitly.",
    },
  },
  {
    q: {
      id: "Apakah staf atau guru non-IT didampingi sampai benar-benar bisa mengoperasikan sistem?",
      en: "Do non-technical staff and teachers receive hands-on system training?",
    },
    a: {
      id: "Ya. Tahap 06 mewajibkan pelatihan praktik langsung bagi operator dan penyerahan dokumen SOP kerja. Kami juga menyediakan sesi AI & System Training khusus bila institusi ingin mempercepat adaptasi kerja harian.",
      en: "Yes. Stage 06 mandates live operator workshops alongside written SOP handover guides, supplemented by dedicated AI & System Training where needed.",
    },
  },
  {
    q: {
      id: "Apakah seluruh akun domain, server, dan dokumentasi menjadi milik klien?",
      en: "Does our organization retain ownership of domains, servers, and documentation?",
    },
    a: {
      id: "Tentu. Pada tahap serah terima, seluruh akses domain institusi, hosting/VPS, serta dokumentasi operasional diserahkan secara penuh agar lembaga tidak terkunci ketergantungan pada pihak ketiga.",
      en: "Always. Upon project handover, full administrative credentials for domains, cloud hosts, and technical SOP documentation are transferred directly to your organization.",
    },
  },
  {
    q: {
      id: "Bagaimana dukungan teknis setelah aplikasi atau infrastruktur resmi beroperasi?",
      en: "How is post-launch support handled once systems or networks go live?",
    },
    a: {
      id: "Tahap 07 mencakup pemeliharaan berkala, pemantauan kestabilan layanan, perbaikan bug, serta pengembangan fitur lanjutan seiring pertumbuhan organisasi Anda sesuai perjanjian kerja sama.",
      en: "Stage 07 covers scheduled preventive maintenance, system monitoring, bug resolution, and phased feature expansion under agreed partnership terms.",
    },
  },
];

export const SCOPE_PACKAGES = [
  {
    id: "starter",
    name: { id: "Fondasi Digital", en: "Digital Foundation" },
    subtitle: {
      id: "Untuk sekolah, UMKM, atau yayasan yang membangun kanal resmi dan kredibilitas digital pertama.",
      en: "For schools, MSMEs, or nonprofits establishing a fast, credible institutional web foundation.",
    },
    badge: { id: "TAHAP AWAL", en: "FOUNDATION" },
    features: {
      id: [
        "Website profil resmi & identitas domain institusi",
        "Hosting terkelola, sertifikat SSL & email resmi",
        "Pelatihan admin pengelola & buku panduan SOP",
        "Dukungan pemeliharaan teknis pasca-rilis",
      ],
      en: [
        "Official institutional website & verified domain",
        "Managed hosting, TLS encryption & branded email",
        "Admin hands-on onboarding & written SOPs",
        "Scheduled post-launch technical maintenance",
      ],
    },
  },
  {
    id: "integrated",
    name: { id: "Ekosistem Terpadu", en: "Integrated Ecosystem" },
    subtitle: {
      id: "Menyatukan sistem informasi custom, infrastruktur jaringan, otomasi AI, dan pelatihan staf dalam satu jalur.",
      en: "Unifying custom workflows, network infrastructure, applied AI, and staff training in one roadmap.",
    },
    badge: { id: "PALING DIREKOMENDASIKAN", en: "RECOMMENDED" },
    highlighted: true,
    features: {
      id: [
        "Aplikasi custom operasional (PPDB, CBT, HRIS, Inventaris)",
        "Asisten AI & AI Knowledge Base berbasis SOP resmi lembaga",
        "Penataan topologi LAN/Wi-Fi, VLAN, CCTV & keamanan akses",
        "Pelatihan praktik IT & AI untuk guru, admin, dan staf",
        "Pengawalan penuh 7 tahap hingga serah terima dokumentasi",
      ],
      en: [
        "Custom operational systems (Admissions, CBT, HRIS, Inventory)",
        "SOP-grounded AI Knowledge Base & inquiry automation",
        "Structured LAN/Wi-Fi, VLAN isolation & CCTV hardening",
        "Applied IT & AI workshops for operational teams",
        "Full 7-stage engineering delivery & ownership transfer",
      ],
    },
  },
  {
    id: "enterprise",
    name: { id: "Infrastruktur & Colocation", en: "Infrastructure & Colocation" },
    subtitle: {
      id: "Untuk institusi berserver fisik, kebutuhan hardware ruang kerja/kelas, dan sinkronisasi API lintas sistem.",
      en: "For organizations operating dedicated servers, multi-room hardware rollouts, and API integrations.",
    },
    badge: { id: "SKALA PENUH", en: "FULL SCALE" },
    features: {
      id: [
        "Penempatan server colocation di pusat data mitra + Remote Hands",
        "Pengadaan komputer, server fisik, NAS & smartboard bergaransi",
        "Pengembangan API & sinkronisasi data antarsistem internal",
        "Pemantauan ketersediaan layanan & pemeliharaan preventif",
      ],
      en: [
        "Partner data center Server Colocation + Remote Hands",
        "Workstation, server, NAS & smartboard procurement",
        "Custom API engineering & cross-platform synchronization",
        "Continuous health monitoring & preventive maintenance",
      ],
    },
  },
];
