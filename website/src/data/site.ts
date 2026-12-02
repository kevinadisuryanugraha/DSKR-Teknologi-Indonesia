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
  subItems: { name: string; desc: BiText }[];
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
  brand: "DSKR Teknologi Indonesia",
  shortBrand: "DSKR",
  tagline: {
    id: "Satu Mitra, Semua Layanan IT.",
    en: "One Partner, All IT Solutions.",
  },
  subTagline: {
    id: "One-Stop IT Solution Provider untuk Pendidikan, UMKM, dan Lembaga Filantropi di Indonesia.",
    en: "One-Stop IT Solution Provider for Education, MSMEs, and Philanthropic Institutions across Indonesia.",
  },
  contact: {
    address: {
      id: "Jl. Pajajaran No. 48, Bogor, Jawa Barat 16143 (Dummy)",
      en: "48 Pajajaran St., Bogor, West Java 16143 (Dummy)",
    },
    whatsappDisplay: "+62 812-3456-7890",
    whatsappHref: "https://wa.me/6281234567890",
    email: "halo@dskr.id",
    website: "https://dskr.id",
    hours: {
      id: "Senin–Jumat, 09.00–17.00 WIB",
      en: "Monday–Friday, 09:00–17:00 WIB",
    },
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
    shortTitle: { id: "Custom System", en: "Custom Systems" },
    tagline: {
      id: "Website, aplikasi, dan sistem informasi berbasis proyek khusus.",
      en: "Bespoke websites, web apps, and institutional information systems.",
    },
    summary: {
      id: "Pengembangan website, aplikasi, dan sistem informasi berbasis proyek (custom project) yang dirancang sesuai kebutuhan, karakteristik, dan proses bisnis masing-masing pelanggan, lengkap dengan dukungan teknis berkelanjutan.",
      en: "Project-based websites, applications, and information systems tailored to your organization's workflow and operational goals, backed by continuous technical support.",
    },
    subItems: [
      {
        name: "Institutional & Corporate Web",
        desc: {
          id: "Portal profil resmi sekolah, pesantren, UMKM, dan lembaga sosial dengan performa cepat dan SEO rapi.",
          en: "Fast, SEO-ready institutional portals for schools, boarding schools, MSMEs, and nonprofits.",
        },
      },
      {
        name: "Academic & Operational Systems",
        desc: {
          id: "Sistem PPDB, CBT, monitoring ibadah & konsumsi santri, HRIS, inventaris, dan manajemen kas.",
          en: "Admissions, CBT, student monitoring, HRIS, inventory, and cash-flow management systems.",
        },
      },
      {
        name: "Continuous Maintenance",
        desc: {
          id: "Pembaruan fitur, perbaikan bug, dan pendampingan teknis setelah sistem berjalan.",
          en: "Feature iteration, bug fixes, and ongoing technical support post-launch.",
        },
      },
    ],
    fits: [
      { id: "Sekolah, Madrasah & Pesantren", en: "Schools & Islamic Boarding Schools" },
      { id: "UMKM yang butuh sistem operasional spesifik", en: "MSMEs needing tailored workflows" },
      { id: "Yayasan & Lembaga Amil Zakat", en: "Foundations & Zakat Institutions" },
    ],
    deliverables: [
      { id: "Analisis kebutuhan & arsitektur sistem", en: "Requirements brief & system architecture" },
      { id: "Aplikasi web/mobile siap produksi", en: "Production-ready web/mobile application" },
      { id: "Dokumentasi & pelatihan operator", en: "Operator documentation & onboarding" },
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
    shortTitle: { id: "IT Training", en: "IT Training" },
    tagline: {
      id: "Peningkatan kecakapan AI dan penguasaan sistem untuk tim Anda.",
      en: "Practical AI literacy and system adoption training for your staff.",
    },
    summary: {
      id: "Menjembatani kesenjangan literasi digital melalui pelatihan pemanfaatan AI terapan dan pendampingan pengoperasian sistem agar investasi teknologi langsung berdampak pada produktivitas tim.",
      en: "Bridging the digital capability gap through applied AI training and hands-on system onboarding so every software investment drives measurable productivity.",
    },
    subItems: [
      {
        name: "AI Training",
        desc: {
          id: "Pelatihan pemanfaatan kecerdasan buatan (AI) untuk meningkatkan produktivitas guru, admin, dan staf usaha.",
          en: "Practical AI productivity training for educators, admins, and operations teams.",
        },
      },
      {
        name: "System Training",
        desc: {
          id: "Pelatihan penggunaan dan pengoperasian sistem yang dikembangkan DSKR agar dimanfaatkan secara optimal.",
          en: "Hands-on training for systems built by DSKR to ensure smooth daily adoption.",
        },
      },
    ],
    fits: [
      { id: "Guru & tenaga kependidikan", en: "Teachers & school administrators" },
      { id: "Tim operasional UMKM", en: "MSME operational teams" },
      { id: "Pengelola program lembaga filantropi", en: "Nonprofit program managers" },
    ],
    deliverables: [
      { id: "Modul pelatihan kontekstual sesuai peran", en: "Role-specific training modules" },
      { id: "Sesi praktik langsung & evaluasi", en: "Live workshop & capability check" },
      { id: "Panduan ringkas & rekaman SOP", en: "Quick-reference SOP & guides" },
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
      id: "Jaringan, server lokal, CCTV, pemeliharaan, dan keamanan siber.",
      en: "Networks, local servers, surveillance, maintenance, and network security.",
    },
    summary: {
      id: "Perencanaan, instalasi, pengamanan, dan pemeliharaan infrastruktur jaringan serta server fisik agar operasional kampus, kantor, dan pesantren berjalan stabil tanpa gangguan.",
      en: "End-to-end design, deployment, security hardening, and maintenance of local networks and servers for reliable daily operations.",
    },
    subItems: [
      {
        name: "Network Infrastructure",
        desc: {
          id: "Perencanaan, instalasi, dan konfigurasi jaringan LAN, Wi-Fi, serta konektivitas internet.",
          en: "LAN, enterprise Wi-Fi, and multi-area internet connectivity architecture.",
        },
      },
      {
        name: "CCTV & Surveillance",
        desc: {
          id: "Pengadaan, instalasi, dan konfigurasi sistem pengawasan berbasis CCTV.",
          en: "End-to-end CCTV monitoring deployment and NVR configuration.",
        },
      },
      {
        name: "Server Infrastructure",
        desc: {
          id: "Instalasi, konfigurasi, dan pengembangan infrastruktur server lokal maupun virtualisasi.",
          en: "On-premise server provisioning, virtualization, and storage setup.",
        },
      },
      {
        name: "IT Maintenance",
        desc: {
          id: "Pemeliharaan berkala dan perbaikan infrastruktur teknologi informasi.",
          en: "Preventive maintenance and rapid troubleshooting for IT infrastructure.",
        },
      },
      {
        name: "Network Security",
        desc: {
          id: "Penerapan sistem pengamanan jaringan dan segmentasi akses infrastruktur IT.",
          en: "Firewall policies, VLAN segmentation, and infrastructure security controls.",
        },
      },
    ],
    fits: [
      { id: "Sekolah & pesantren multi-gedung", en: "Multi-building schools & campuses" },
      { id: "Kantor operasional UMKM", en: "Growing business offices" },
      { id: "Pusat layanan & gudang logistik", en: "Service hubs & warehouses" },
    ],
    deliverables: [
      { id: "Topologi jaringan & rencana titik akses", en: "Network topology & coverage plan" },
      { id: "Instalasi rapi, pelabelan & dokumentasi", en: "Structured cabling, labeling & docs" },
      { id: "Jadwal maintenance & monitoring", en: "Maintenance schedule & health check" },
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
      id: "Pengadaan perangkat IT tepat spesifikasi siap pakai di lokasi.",
      en: "Specification-matched IT hardware sourcing and ready-to-use deployment.",
    },
    summary: {
      id: "Pengadaan perangkat keras teknologi informasi yang disesuaikan dengan kebutuhan riil, anggaran, dan spesifikasi teknis pelanggan—mulai dari komputer kerja hingga perangkat pembelajaran interaktif.",
      en: "Tailored hardware sourcing aligned with real workload requirements and budget—from workstations to smart classroom displays.",
    },
    subItems: [
      {
        name: "Computing Devices",
        desc: {
          id: "Komputer desktop, laptop kerja, dan workstation.",
          en: "Desktop PCs, laptops, and performance workstations.",
        },
      },
      {
        name: "Server & Storage",
        desc: {
          id: "Server fisik, NAS, dan perangkat penyimpanan data.",
          en: "Rack/tower servers, NAS, and enterprise storage.",
        },
      },
      {
        name: "Networking Devices",
        desc: {
          id: "Router, managed switch, access point, dan perangkat jaringan.",
          en: "Routers, managed switches, and enterprise access points.",
        },
      },
      {
        name: "Security Devices",
        desc: {
          id: "CCTV, NVR, DVR, dan perangkat keamanan fisik.",
          en: "CCTV cameras, NVRs, DVRs, and physical security gear.",
        },
      },
      {
        name: "Peripheral Devices",
        desc: {
          id: "Printer, scanner, monitor, dan perangkat pendukung kerja.",
          en: "Printers, scanners, monitors, and office peripherals.",
        },
      },
      {
        name: "Educational Technology",
        desc: {
          id: "Proyektor, smart board, interactive flat panel, dan perangkat pembelajaran digital.",
          en: "Projectors, smart boards, and interactive classroom panels.",
        },
      },
      {
        name: "Power & Supporting Equipment",
        desc: {
          id: "UPS, rack server, dan perangkat pendukung infrastruktur IT.",
          en: "UPS backup power, server racks, and mounting hardware.",
        },
      },
    ],
    fits: [
      { id: "Laboratorium komputer & kelas digital", en: "Computer labs & smart classrooms" },
      { id: "Peremajaan perangkat kantor & admin", en: "Office & administrative upgrades" },
      { id: "Pembangunan ruang server internal", en: "In-house server room builds" },
    ],
    deliverables: [
      { id: "Rekomendasi spesifikasi & perbandingan unit", en: "Spec sheet & unit comparison" },
      { id: "Pengadaan unit bergaransi resmi", en: "Warranty-backed hardware delivery" },
      { id: "Instalasi awal & uji fungsi di lokasi", en: "On-site setup & acceptance check" },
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
      id: "Identitas domain resmi, cloud VPS, email bisnis, dan migrasi aman.",
      en: "Official domains, cloud VPS, business email, SSL, and seamless migrations.",
    },
    summary: {
      id: "Pengelolaan penuh fondasi kehadiran digital institusi Anda: registrasi domain resmi (.sch.id, .or.id, .co.id, .id), web hosting, VPS cloud, email institusi, SSL, hingga migrasi tanpa downtime.",
      en: "Complete management of your digital foundation: official domain registration, web hosting, cloud VPS, branded email, SSL, and zero-stress migrations.",
    },
    subItems: [
      {
        name: "Domain Registration",
        desc: {
          id: "Pendaftaran, perpanjangan, dan pengelolaan domain resmi.",
          en: "Registration, renewal, and DNS management for institutional domains.",
        },
      },
      {
        name: "Web Hosting",
        desc: {
          id: "Penyediaan hosting terkelola untuk website dan aplikasi.",
          en: "Managed hosting tailored for websites and portals.",
        },
      },
      {
        name: "Cloud Hosting & VPS",
        desc: {
          id: "Penyediaan server virtual berbasis cloud dengan sumber daya terukur.",
          en: "Dedicated-resource cloud VPS for growing applications.",
        },
      },
      {
        name: "Business Email",
        desc: {
          id: "Email profesional menggunakan nama domain resmi institusi.",
          en: "Professional email addresses on your organization's domain.",
        },
      },
      {
        name: "SSL Certificate",
        desc: {
          id: "Penyediaan dan konfigurasi sertifikat keamanan HTTPS.",
          en: "Automated SSL/TLS certificate provisioning and renewal.",
        },
      },
      {
        name: "Hosting Management",
        desc: {
          id: "Pengelolaan, pemeliharaan, backup rutin, dan monitoring hosting.",
          en: "Ongoing management, automated backups, and uptime monitoring.",
        },
      },
      {
        name: "Website & Server Migration",
        desc: {
          id: "Migrasi website, aplikasi, dan data antarlayanan hosting maupun server.",
          en: "Clean migration of websites, apps, and databases across hosts.",
        },
      },
    ],
    fits: [
      { id: "Institusi yang migrasi dari hosting lama", en: "Organizations migrating legacy hosts" },
      { id: "Sekolah & yayasan yang butuh email resmi", en: "Schools & nonprofits needing branded mail" },
      { id: "Aplikasi web dengan trafik musiman (PPDB)", en: "Web apps with seasonal traffic spikes" },
    ],
    deliverables: [
      { id: "Domain & DNS terkonfigurasi SPF/DKIM", en: "Configured DNS with SPF/DKIM" },
      { id: "Server & SSL aktif dengan backup terjadwal", en: "Live server, SSL & scheduled backups" },
      { id: "Dokumentasi akses milik klien", en: "Client-owned credential handover" },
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
    shortTitle: { id: "AI & API", en: "AI & API" },
    tagline: {
      id: "Integrasi kecerdasan buatan, chatbot pengetahuan internal, dan otomasi API.",
      en: "Applied AI integration, internal knowledge bases, and API workflow automation.",
    },
    summary: {
      id: "Menghadirkan kemampuan AI praktis ke dalam sistem dan proses kerja harian—mulai dari chatbot layanan informasi, asisten dokumen internal, hingga integrasi API antaraplikasi.",
      en: "Embedding practical AI directly into your systems and operations—from service chatbots and document knowledge bases to cross-system API automation.",
    },
    subItems: [
      {
        name: "AI Integration",
        desc: {
          id: "Integrasi kecerdasan buatan ke dalam aplikasi dan sistem informasi pelanggan.",
          en: "Integrating AI capabilities directly into existing customer applications.",
        },
      },
      {
        name: "AI Chatbot & Assistant",
        desc: {
          id: "Pengembangan chatbot dan asisten virtual berbasis AI untuk layanan informasi 24/7.",
          en: "24/7 AI assistants for admissions, customer inquiries, and internal helpdesks.",
        },
      },
      {
        name: "Workflow Automation",
        desc: {
          id: "Otomasi proses kerja dan aktivitas operasional yang berulang.",
          en: "Automating repetitive operational workflows and notifications.",
        },
      },
      {
        name: "API Development",
        desc: {
          id: "Pengembangan API terstruktur sesuai kebutuhan sistem pelanggan.",
          en: "Custom REST/GraphQL API engineering tailored to your platform.",
        },
      },
      {
        name: "API Integration",
        desc: {
          id: "Integrasi antarsistem dan aplikasi pihak ketiga (pembayaran, notifikasi, data).",
          en: "Connecting third-party APIs, payment gateways, and internal databases.",
        },
      },
      {
        name: "AI Knowledge Base",
        desc: {
          id: "Pengembangan sistem AI berbasis dokumen, SOP, dan sumber pengetahuan internal institusi.",
          en: "Document-grounded AI search across institutional SOPs and policies.",
        },
      },
      {
        name: "Intelligent Data Processing",
        desc: {
          id: "Pemrosesan, ekstraksi, dan analisis data terstruktur berbasis AI.",
          en: "AI-assisted document extraction, classification, and reporting.",
        },
      },
    ],
    fits: [
      { id: "Tim admin dengan pertanyaan berulang (PPDB/CS)", en: "Teams handling high-volume inquiries" },
      { id: "Organisasi yang ingin menyatukan banyak sistem", en: "Organizations unifying siloed tools" },
      { id: "Bisnis yang ingin otomasi laporan & dokumen", en: "Businesses automating document workflows" },
    ],
    deliverables: [
      { id: "Endpoint API & dokumentasi integrasi", en: "API endpoints & integration docs" },
      { id: "Asisten AI berbasis dokumen terkurasi", en: "Curated document-grounded AI assistant" },
      { id: "Guardrail, logging & kontrol kuota", en: "Guardrails, logging & usage controls" },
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
      id: "Penempatan server fisik Anda di fasilitas pusat data mitra yang andal.",
      en: "Physical server placement inside partner data centers with full monitoring.",
    },
    summary: {
      id: "Layanan penempatan dan pengelolaan perangkat server milik pelanggan melalui kerja sama dengan penyedia fasilitas pusat data (data center) pihak ketiga untuk menjamin keandalan daya, pendinginan, dan keamanan fisik.",
      en: "Colocation and managed hands-on support for your dedicated server hardware inside partner data centers with redundant power, cooling, and physical security.",
    },
    subItems: [
      {
        name: "Server Colocation",
        desc: {
          id: "Penempatan server milik pelanggan pada fasilitas pusat data mitra.",
          en: "Placement of client-owned servers inside partner data centers.",
        },
      },
      {
        name: "Rack Space",
        desc: {
          id: "Penyediaan ruang rack (1U/2U/4U atau dedicated) untuk perangkat server.",
          en: "Dedicated rack unit space tailored to your server chassis.",
        },
      },
      {
        name: "Power & Cooling",
        desc: {
          id: "Penyediaan daya listrik tercadang dan sistem pendinginan pusat data.",
          en: "Redundant power feeds and precision data center cooling.",
        },
      },
      {
        name: "Network Connectivity",
        desc: {
          id: "Penyediaan konektivitas jaringan internet berkecepatan stabil.",
          en: "High-availability data center network uplinks.",
        },
      },
      {
        name: "Physical Security",
        desc: {
          id: "Pengamanan fisik perangkat server pada fasilitas pusat data.",
          en: "Controlled physical access and 24/7 facility security.",
        },
      },
      {
        name: "Server Monitoring",
        desc: {
          id: "Pemantauan kondisi dan ketersediaan server secara berkala.",
          en: "Continuous server health and uptime monitoring.",
        },
      },
      {
        name: "Remote Hands Support",
        desc: {
          id: "Dukungan teknis penanganan perangkat server langsung di lokasi pusat data.",
          en: "On-site technical assistance inside the data center facility.",
        },
      },
    ],
    fits: [
      { id: "Institusi yang memiliki server fisik sendiri", en: "Institutions owning physical servers" },
      { id: "Sistem akademik/keuangan butuh uptime tinggi", en: "Mission-critical apps needing uptime" },
      { id: "Perusahaan yang menghindari beban listrik & ruang server kantor", en: "Teams offloading office power & cooling" },
    ],
    deliverables: [
      { id: "Alokasi rack, IP publik & konektivitas", en: "Rack allocation, IP & uplink setup" },
      { id: "Konfigurasi monitoring & alerting", en: "Health monitoring & alert channels" },
      { id: "Prosedur Remote Hands & eskalasi", en: "Remote Hands & escalation SLA" },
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
    tier: { id: "PRIMARY MARKET", en: "PRIMARY MARKET" },
    title: { id: "Institusi Pendidikan", en: "Educational Institutions" },
    desc: {
      id: "Sekolah formal dan nonformal, madrasah, pondok pesantren, perguruan tinggi, hingga lembaga kursus yang membutuhkan digitalisasi akademik dan manajemen.",
      en: "Formal and non-formal schools, madrasahs, boarding schools, universities, and training centers modernizing academic and campus operations.",
    },
    examples: ["KLASSA Edutech", "Sekolah Akhwat Shofiyyah", "CBT System", "SantriMeal AI"],
  },
  {
    tier: { id: "SECONDARY MARKET", en: "SECONDARY MARKET" },
    title: { id: "Pelaku UMKM", en: "Micro, Small & Medium Enterprises" },
    desc: {
      id: "Pelaku usaha berkembang yang membutuhkan website bisnis kredibel, sistem inventaris, kasir, dan otomasi operasional untuk menaikkan daya saing.",
      en: "Growing MSMEs seeking credible web presence, inventory workflows, operational apps, and automation to compete effectively.",
    },
    examples: ["Panggonan Resto", "SyariahMas", "Laundry RFID", "Lextera Law Firm"],
  },
  {
    tier: { id: "TERTIARY MARKET", en: "TERTIARY MARKET" },
    title: { id: "Lembaga Filantropi", en: "Philanthropic Institutions" },
    desc: {
      id: "Lembaga amil zakat, lembaga wakaf, yayasan sosial, lembaga kemanusiaan, dan organisasi nirlaba yang mengutamakan transparansi tata kelola dan pelayanan donatur.",
      en: "Zakat agencies, waqf foundations, social nonprofits, and humanitarian organizations strengthening governance transparency and donor service.",
    },
    examples: ["Cinta Sedekah", "Bimbingan Islam", "KelolaDKM"],
  },
];

export const DIGITAL_BENCHMARKS = [
  {
    source: "APJII",
    label: { id: "Penetrasi Internet Indonesia", en: "Indonesia Internet Penetration" },
    value: "81,72%",
    sub: { id: "235,26 juta pengguna internet aktif", en: "235.26 million active internet users" },
    barPercent: 82,
    note: {
      id: "Akses internet sudah sangat luas, namun belum otomatis diikuti kesiapan sistem digital.",
      en: "Connectivity is widespread, yet institutional digital maturity still lags behind.",
    },
  },
  {
    source: "IMDI / Databoks",
    label: { id: "Belum Tertarik Layanan Digital", en: "Low Digital Service Adoption" },
    value: "28,02%",
    sub: { id: "17,74% responden belum memahami aktivitas digital", en: "17.74% unfamiliar with productive digital activities" },
    barPercent: 28,
    note: {
      id: "Solusi teknologi wajib disertai pelatihan (IT Training) agar benar-benar dipakai tim.",
      en: "Software without hands-on staff training leads to underutilized systems.",
    },
  },
  {
    source: "BRIN",
    label: { id: "Kesiapan Digital UMKM", en: "MSME Digital Readiness" },
    value: "2 / 5",
    sub: { id: "Level 2 dari skala 5 kematangan digital", en: "Level 2 out of 5 maturity scale" },
    barPercent: 40,
    note: {
      id: "Keterbatasan SDM, inovasi, dan kesenjangan kompetensi menuntut mitra pendamping menyeluruh.",
      en: "Skill and operational gaps require an integrated partner rather than fragmented vendors.",
    },
  },
];

export const SECURITY_METRICS = [
  {
    value: "8,85%",
    label: { id: "Meragukan keamanan data pribadi", en: "Concerned about personal data security" },
  },
  {
    value: "5,55%",
    label: { id: "Mengkhawatirkan keamanan perangkat", en: "Concerned about device security" },
  },
];

export const COMPANY_VALUES = [
  {
    num: "01",
    title: { id: "Adaptability — Adaptif", en: "Adaptability" },
    desc: {
      id: "Adaptif terhadap perkembangan teknologi serta mampu menyesuaikan solusi dengan kebutuhan dan karakteristik tiap pelanggan.",
      en: "Adaptive to emerging technologies while tailoring every solution to each client's real context.",
    },
  },
  {
    num: "02",
    title: { id: "Excellence — Keunggulan", en: "Excellence" },
    desc: {
      id: "Mengutamakan kualitas, profesionalisme, dan perbaikan berkelanjutan dalam setiap produk, layanan, dan pekerjaan.",
      en: "Prioritizing craft, professionalism, and continuous improvement in every deliverable.",
    },
  },
  {
    num: "03",
    title: { id: "Collaboration — Kolaborasi", en: "Collaboration" },
    desc: {
      id: "Mengedepankan kerja sama dan sinergi, baik secara internal maupun dengan pelanggan, dalam mencapai tujuan bersama.",
      en: "Fostering transparent partnership internally and alongside client teams toward shared outcomes.",
    },
  },
];

export const ADVANTAGES = [
  {
    num: "01",
    title: { id: "One-Stop IT Solution", en: "One-Stop IT Solution" },
    desc: {
      id: "Tujuh kategori produk dan jasa IT terintegrasi melalui satu mitra—tanpa repot mengelola banyak vendor terpisah.",
      en: "Seven integrated IT product and service categories under one accountable partner.",
    },
  },
  {
    num: "02",
    title: { id: "Customizable Solutions", en: "Customizable Solutions" },
    desc: {
      id: "Setiap sistem, jaringan, dan pelatihan disesuaikan dengan proses bisnis, budaya kerja, dan karakteristik institusi Anda.",
      en: "Systems, infrastructure, and training tailored to your organization's workflow and constraints.",
    },
  },
  {
    num: "03",
    title: { id: "Continuous Technical Support", en: "Continuous Technical Support" },
    desc: {
      id: "Dukungan teknis berkelanjutan menjaga sistem tetap andal, aman, dan relevan setelah serah terima selesai.",
      en: "Ongoing technical support keeping operations reliable long after initial deployment.",
    },
  },
  {
    num: "04",
    title: { id: "Scalable Solutions", en: "Scalable Solutions" },
    desc: {
      id: "Arsitektur dirancang bertumbuh seiring peningkatan jumlah siswa, cabang usaha, atau kapasitas transaksi lembaga.",
      en: "Technology foundations built to scale alongside student count, outlets, or transaction volume.",
    },
  },
  {
    num: "05",
    title: { id: "Flexible Partnership", en: "Flexible Partnership" },
    desc: {
      id: "Skema kerja sama fleksibel yang mempertimbangkan kebutuhan, tahapan prioritas, dan kondisi masing-masing mitra.",
      en: "Flexible collaboration models aligned with your priorities, timeline, and budget stage.",
    },
  },
];

export const FOUNDERS: Founder[] = [
  {
    initials: "S",
    name: "Suhandi",
    role: "Managing Partner",
    bio: {
      id: "Bertanggung jawab atas arah strategis, pengembangan bisnis, koordinasi antarmitra, serta pengambilan keputusan akhir perusahaan.",
      en: "Leads corporate strategy, business development, partner alignment, and executive governance.",
    },
    focus: ["Strategy", "Partnerships", "Governance"],
  },
  {
    initials: "DS",
    name: "Dhayu Setiawan",
    role: "Infrastructure Partner",
    bio: {
      id: "Bertanggung jawab atas perencanaan, pengembangan, dan pengelolaan infrastruktur teknologi informasi serta kesiapan server.",
      en: "Leads IT infrastructure architecture, network reliability, virtualization, and server operations.",
    },
    focus: ["Network", "Proxmox & Server", "Colocation"],
  },
  {
    initials: "KS",
    name: "Kevin Sanjaya",
    role: "Software Development Partner",
    bio: {
      id: "Bertanggung jawab atas perancangan, pengembangan, dan integrasi perangkat lunak, aplikasi web, API, serta sistem informasi.",
      en: "Leads software architecture, full-stack web engineering, API systems, and AI integration.",
    },
    focus: ["Web & Apps", "API Systems", "AI Engineering"],
  },
  {
    initials: "RA",
    name: "Ridwan Anjasmara",
    role: "Technical Partner",
    bio: {
      id: "Bertanggung jawab atas instalasi, konfigurasi, pemeliharaan perangkat teknologi, serta dukungan teknis pelanggan di lapangan.",
      en: "Leads hardware deployment, on-site configuration, preventive maintenance, and client support.",
    },
    focus: ["Deployment", "Hardware & CCTV", "Tech Support"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: { id: "Consultation", en: "Consultation" },
    desc: {
      id: "Konsultasi awal untuk memahami kebutuhan, kondisi lapangan, dan permasalahan utama pelanggan.",
      en: "Initial discovery conversation to understand operational needs, environment, and core pain points.",
    },
  },
  {
    step: "02",
    title: { id: "Requirement Analysis", en: "Requirement Analysis" },
    desc: {
      id: "Analisis kebutuhan untuk menetapkan spesifikasi teknis, ruang lingkup pekerjaan, dan solusi yang paling tepat.",
      en: "Technical specification, scope definition, and architecture alignment matched to real constraints.",
    },
  },
  {
    step: "03",
    title: { id: "Proposal & Agreement", en: "Proposal & Agreement" },
    desc: {
      id: "Pengajuan penawaran resmi berisi ruang lingkup, estimasi biaya, jadwal pengerjaan, dan kesepakatan kerja sama.",
      en: "Formal proposal detailing deliverables, timeline, investment structure, and mutual agreement.",
    },
  },
  {
    step: "04",
    title: { id: "Development & Implementation", en: "Development & Implementation" },
    desc: {
      id: "Pelaksanaan pengembangan sistem, pengadaan perangkat, instalasi, dan implementasi sesuai kesepakatan.",
      en: "Iterative software engineering, hardware sourcing, installation, and system integration.",
    },
  },
  {
    step: "05",
    title: { id: "Testing & Evaluation", en: "Testing & Evaluation" },
    desc: {
      id: "Pengujian menyeluruh dan evaluasi hasil kerja untuk memastikan kesesuaian dengan spesifikasi yang disepakati.",
      en: "Rigorous QA testing and acceptance evaluation against agreed specifications.",
    },
  },
  {
    step: "06",
    title: { id: "Training & Handover", en: "Training & Handover" },
    desc: {
      id: "Pelatihan pengguna, penyerahan dokumentasi operasional, dan serah terima resmi hasil pekerjaan.",
      en: "Staff training, complete operational documentation, and structured project handover.",
    },
  },
  {
    step: "07",
    title: { id: "Continuous Support", en: "Continuous Support" },
    desc: {
      id: "Penyediaan layanan pemeliharaan berkala, dukungan teknis responsif, dan pengembangan lanjutan.",
      en: "Ongoing maintenance, responsive technical support, and future capability expansion.",
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "01",
    name: "KLASSA Edutech",
    url: "https://klassa-edutech.com/",
    domain: "klassa-edutech.com",
    image: "/images/portfolio/01.jpg",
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
    image: "/images/portfolio/02.jpg",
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
    image: "/images/portfolio/03.jpg",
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
    image: "/images/portfolio/04.jpg",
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
    image: "/images/portfolio/05.jpg",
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
    image: "/images/portfolio/06.jpg",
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
    image: "/images/portfolio/07.jpg",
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
    image: "/images/portfolio/08.jpg",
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
    image: "/images/portfolio/09.jpg",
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
    image: "/images/portfolio/10.jpg",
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
    image: "/images/portfolio/11.jpg",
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
    image: "/images/portfolio/12.jpg",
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
    image: "/images/portfolio/13.jpg",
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
    image: "/images/portfolio/14.jpg",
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
    image: "/images/portfolio/15.jpg",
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
    image: "/images/portfolio/16.jpg",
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
    image: "/images/portfolio/17.jpg",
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
    image: "/images/portfolio/18.jpg",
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
    image: "/images/portfolio/19.jpg",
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
    image: "/images/portfolio/20.jpg",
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
    image: "/images/portfolio/21.jpg",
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
    image: "/images/portfolio/22.jpg",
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
    image: "/images/portfolio/23.jpg",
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
    image: "/images/portfolio/24.jpg",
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
    image: "/images/portfolio/25.jpg",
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
    image: "/images/portfolio/26.jpg",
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
    image: "/images/portfolio/27.jpg",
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
      en: "Can DSKR handle software, infrastructure, and hardware in one project?",
    },
    a: {
      id: "Ya. DSKR beroperasi sebagai One-Stop IT Solution Provider dengan 7 kategori layanan yang saling terintegrasi, sehingga institusi tidak perlu membagi tanggung jawab ke banyak vendor berbeda.",
      en: "Yes. DSKR operates as a One-Stop IT Solution Provider across 7 integrated categories, eliminating vendor fragmentation.",
    },
  },
  {
    q: {
      id: "Bagaimana skema biaya atau kerja sama di DSKR?",
      en: "How does DSKR structure pricing and partnerships?",
    },
    a: {
      id: "Kami menerapkan prinsip Flexible Partnership. Ruang lingkup dan penawaran disusun setelah tahap Consultation dan Requirement Analysis agar sesuai kebutuhan riil serta kemampuan institusi.",
      en: "We follow a Flexible Partnership model. Scope and investment proposals are tailored after Consultation and Requirement Analysis.",
    },
  },
  {
    q: {
      id: "Apakah portofolio yang ditampilkan merupakan pengalaman resmi perusahaan atau para pendiri?",
      en: "Are the listed portfolio projects corporate DSKR projects or founder track records?",
    },
    a: {
      id: "Sesuai dokumen profil resmi DSKR, 27+ portofolio yang ditampilkan merupakan rekam jejak profesional dan kontribusi para pendiri sebelum maupun selama membangun DSKR—bukan klaim proyek resmi badan usaha kecuali dinyatakan terpisah.",
      en: "In full transparency per our company profile, the showcased links represent the professional track record and contributions of DSKR's founders.",
    },
  },
  {
    q: {
      id: "Apakah tim non-IT di sekolah atau UMKM mendapat pelatihan penggunaan sistem?",
      en: "Do non-technical staff at schools or MSMEs receive system training?",
    },
    a: {
      id: "Tentu. Tahap ke-6 dalam alur kerja sama kami adalah Training & Handover, dan kami juga menyediakan layanan IT Training & Development (AI Training & System Training).",
      en: "Yes. Stage 6 of our workflow is dedicated to Training & Handover, complemented by our IT Training & Development service.",
    },
  },
  {
    q: {
      id: "Bagaimana dukungan teknis setelah website atau infrastruktur selesai dipasang?",
      en: "What happens after our website, app, or infrastructure goes live?",
    },
    a: {
      id: "Tahap ke-7 kami adalah Continuous Support—mencakup pemeliharaan berkala, pemantauan server/hosting, serta pengembangan lanjutan sesuai kesepakatan kerja sama.",
      en: "Stage 7 covers Continuous Support—including preventive maintenance, server monitoring, and iterative feature updates.",
    },
  },
  {
    q: {
      id: "Apakah website ini membutuhkan server khusus atau bisa di hosting standar?",
      en: "Can DSKR deploy lightweight websites for standard shared hosting?",
    },
    a: {
      id: "Website ini sendiri dibangun dan diekspor sebagai bundel statis cepat yang berjalan lancar di hosting standar, sementara aplikasi kompleks dapat kami tempatkan di VPS cloud atau colocation.",
      en: "This site itself is statically exported for standard hosting, while heavier custom systems can be hosted on cloud VPS or server colocation.",
    },
  },
];

export const SCOPE_PACKAGES = [
  {
    id: "starter",
    name: { id: "Fondasi Digital", en: "Digital Foundation" },
    subtitle: {
      id: "Untuk sekolah, UMKM, atau yayasan yang mulai membangun kehadiran digital resmi.",
      en: "For schools, MSMEs, or nonprofits launching an official digital presence.",
    },
    badge: { id: "TAHAP AWAL", en: "STARTER" },
    features: {
      id: [
        "Website profil resmi & domain institusi",
        "Hosting terkelola + SSL + email bisnis",
        "Pelatihan admin & serah terima SOP",
        "Dukungan teknis berkelanjutan",
      ],
      en: [
        "Official profile website & institutional domain",
        "Managed hosting + SSL + branded business email",
        "Admin training & SOP handover",
        "Continuous technical support",
      ],
    },
  },
  {
    id: "integrated",
    name: { id: "Ekosistem Terpadu", en: "Integrated Ecosystem" },
    subtitle: {
      id: "Menggabungkan sistem informasi custom, infrastruktur jaringan, dan adopsi AI.",
      en: "Combining custom information systems, network infrastructure, and applied AI.",
    },
    badge: { id: "PALING RELEVAN", en: "RECOMMENDED" },
    highlighted: true,
    features: {
      id: [
        "Custom System Development (PPDB, HRIS, Inventaris)",
        "AI Knowledge Base / Chatbot informasi 24/7",
        "Penataan jaringan LAN/Wi-Fi, CCTV & keamanan",
        "IT & AI Training untuk seluruh staf terkait",
        "Pendampingan penuh 7 tahap kerja sama",
      ],
      en: [
        "Custom System Development (Admissions, HRIS, Inventory)",
        "24/7 AI Knowledge Base / Service Chatbot",
        "LAN/Wi-Fi, CCTV & network security hardening",
        "Applied IT & AI Training for your staff",
        "Full 7-stage collaborative delivery",
      ],
    },
  },
  {
    id: "enterprise",
    name: { id: "Infrastruktur & Colocation", en: "Infrastructure & Colocation" },
    subtitle: {
      id: "Untuk institusi dengan server fisik, pengadaan perangkat keras, dan integrasi API lintas sistem.",
      en: "For organizations with dedicated servers, hardware rollouts, and API integrations.",
    },
    badge: { id: "SKALA PENUH", en: "FULL SCALE" },
    features: {
      id: [
        "Server Colocation di pusat data mitra + Remote Hands",
        "Pengadaan hardware komputer, server & smart classroom",
        "API Development & sinkronisasi antaraplikasi",
        "Monitoring server 24/7 & pemeliharaan terjadwal",
      ],
      en: [
        "Partner data center Server Colocation + Remote Hands",
        "Workstation, server & smart-classroom procurement",
        "Custom API Development & cross-app sync",
        "24/7 server monitoring & scheduled maintenance",
      ],
    },
  },
];
