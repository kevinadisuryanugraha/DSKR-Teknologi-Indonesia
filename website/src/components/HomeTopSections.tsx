"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Layers, Server, ShieldCheck, Terminal } from "lucide-react";
import {
  DIGITAL_BENCHMARKS,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  SECURITY_METRICS,
  SERVICES,
  SITE_INFO,
  TARGET_MARKETS,
  WORKFLOW_STEPS,
} from "@/data/site";
import { useApp } from "./Providers";
import { HeroCanvas, KineticText, SectionHeader } from "./CodexPrimitives";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "./Arch3D";
import { PortfolioCard } from "./PortfolioCard";
import {
  ParallaxHeroStage,
  ParallaxLayer,
  ParallaxSectionReveal,
} from "./ScrollParallax";

export function HomeTopSections() {
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState(0);
  const [activeSectorFilter, setActiveSectorFilter] = useState<"edu" | "umkm" | "philanthropy">("edu");
  const [activeStep, setActiveStep] = useState(0);
  const [portfolioFilter, setPortfolioFilter] = useState<"all" | PortfolioProject["category"]>("all");

  const tabServices = [SERVICES[0], SERVICES[5], SERVICES[2], SERVICES[3], SERVICES[4]];
  const selectedService = tabServices[activeTab] || SERVICES[0];

  const portfolioCategories: { key: "all" | PortfolioProject["category"]; label: { id: string; en: string } }[] = [
    { key: "all", label: { id: `Semua (${PORTFOLIO_PROJECTS.length})`, en: `All (${PORTFOLIO_PROJECTS.length})` } },
    { key: "edtech", label: { id: "Pendidikan", en: "EdTech" } },
    { key: "enterprise", label: { id: "Enterprise & Sistem", en: "Enterprise" } },
    { key: "business", label: { id: "Website Bisnis", en: "Business Web" } },
    { key: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
    { key: "emerging", label: { id: "AI & Web3", en: "AI & Emerging" } },
  ];

  const visiblePortfolio =
    portfolioFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);

  const sectorContextNote = {
    edu: {
      id: "Fokus Pendidikan: PPDB online, CBT, sistem asrama/santri, LMS & AI produktivitas guru.",
      en: "Education Focus: Online admissions, CBT exams, boarding-school tracking, LMS & educator AI.",
    },
    umkm: {
      id: "Fokus UMKM: Website konversi, inventaris stok, integrasi kasir/ERP & otomasi operasional.",
      en: "MSME Focus: Conversion websites, inventory tracking, POS/ERP sync & workflow automation.",
    },
    philanthropy: {
      id: "Fokus Filantropi: Portal donasi transparan, manajemen DKM/wakaf & laporan program.",
      en: "Philanthropy Focus: Transparent donor portals, waqf/mosque operations & program reporting.",
    },
  }[activeSectorFilter];

  return (
    <>
      {/* SECTION 1: HERO (100% Codex.io centered canvas hero + Scroll Parallax Depth) */}
      <ParallaxHeroStage
        className="relative flex min-h-[540px] overflow-hidden py-24 text-center sm:min-h-[640px] md:h-[clamp(680px,82svh,900px)] md:py-0"
        background={
          <>
            <HeroCanvas />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_0%,rgba(255,255,255,.04)_40%,rgba(255,255,255,.35)_75%,#ffffff_100%)] dark:bg-[linear-gradient(to_bottom,rgba(24,24,24,0)_0%,rgba(24,24,24,.06)_40%,rgba(24,24,24,.45)_75%,#181818_100%)]"
            />
          </>
        }
      >
        <div className="px-4 sm:px-6 md:pt-[clamp(48px,8vh,96px)]">
            <div className="mx-auto max-w-[1040px]">
              <h1 className="text-balance text-[clamp(2.35rem,4.5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.04em] text-foreground/90">
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 0 }}>
                  {lang === "id" ? "Satu Mitra," : "One Partner,"}
                </span>
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 1 }}>
                  {lang === "id" ? "Semua Layanan IT." : "All IT Solutions."}
                </span>
              </h1>

              <p className="reveal-body mx-auto mt-6 max-w-[560px] text-[17px] leading-[1.45] tracking-[-0.32px] text-foreground/75">
                {SITE_INFO.subTagline[lang]}
              </p>

              {/* Codex Announcement Pill */}
              <div className="reveal-body mt-5 flex justify-center">
                <a
                  href="#benchmarks"
                  className="group inline-flex min-h-[36px] max-w-full items-center gap-2 rounded-[4px] border border-black/10 bg-[#f7f7f7] py-1.5 pl-1.5 pr-3 text-left text-[11px] font-medium uppercase leading-snug tracking-[-0.24px] text-foreground/80 transition-colors hover:bg-white sm:text-xs dark:border-white/15 dark:bg-[#1f1f1f] dark:hover:bg-[#292929]"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-6 items-center justify-center rounded-[2px] bg-brand text-brand-foreground font-mono text-[10px] font-bold"
                  >
                    07
                  </span>
                  <span>
                    {lang === "id"
                      ? "7 Kategori Layanan · 4 Pendiri · 27+ Karya Nyata"
                      : "7 Service Categories · 4 Founders · 27+ Live Works"}
                  </span>
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              {/* Dual Action Buttons */}
              <div className="reveal-body mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link prefetch={false}
                  href="/kontak/"
                  className="group inline-flex h-11 items-center gap-2.5 rounded-md bg-primary px-5 text-sm font-semibold tracking-[-0.02em] text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span className="size-1.5 rounded-full bg-brand" />
                  <KineticText
                    text={lang === "id" ? "Jadwalkan Konsultasi Eksekutif" : "Book Executive Consultation"}
                  />
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link prefetch={false}
                  href="/layanan/"
                  className="group inline-flex h-11 items-center gap-2 rounded-md border border-hairline bg-background px-5 text-sm font-medium tracking-[-0.02em] text-foreground transition-colors hover:bg-accent"
                >
                  <KineticText text={lang === "id" ? "Tinjau 7 Solusi & Karya" : "Explore 7 Solutions"} />
                  <ArrowUpRight className="size-4 text-foreground/60" />
                </Link>
              </div>
            </div>
          </div>
      </ParallaxHeroStage>

      {/* SECTION 2: BENTO CAPABILITIES (643fr / 460fr asymmetric split) */}
      <section className="bg-background">
        <div className="flex flex-col gap-[25px] px-4 pb-9 pt-14 sm:gap-8 sm:px-6 sm:pt-[72px] lg:flex-row lg:items-end lg:justify-between lg:pl-[21px] lg:pr-[69px] lg:pt-24">
          <h2 className="text-[2rem] font-medium leading-none tracking-[-0.04em] sm:text-5xl sm:leading-[92%] lg:text-[3.5rem]">
            <span className="reveal-line block text-foreground/90">
              {lang === "id" ? "Semua kebutuhan IT" : "Everything your team needs"}
            </span>
            <span className="reveal-line block text-foreground/50">
              {lang === "id" ? "dalam satu ekosistem" : "in one unified stack"}
            </span>
          </h2>
          <p className="reveal-body max-w-[380px] text-base leading-[1.4] tracking-[-0.02em] text-foreground/80">
            {lang === "id"
              ? "Kami tangani sistem informasi, AI, jaringan, hingga server colocation agar tim Anda fokus melayani siswa, pelanggan, dan donatur."
              : "We handle custom software, AI, networks, and colocation so your team can focus on students, customers, and donors."}
          </p>
        </div>

        <div className="border-t border-hairline max-lg:divide-y max-lg:divide-hairline lg:grid lg:min-h-[580px] lg:grid-cols-[643fr_460fr]">
          {/* Left Bento Card */}
          <div className="relative min-w-0 overflow-hidden border-hairline px-4 pt-6 pb-6 lg:border-r lg:px-7 lg:pb-7">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-medium leading-none tracking-[-0.04em] text-foreground/90 lg:text-[32px]">
                {lang === "id" ? "Sistem Custom & AI Terapan" : "Custom Systems & Applied AI"}
              </h3>
              <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                01 + 06
              </span>
            </div>
            <p className="mt-4 max-w-[460px] text-sm leading-[1.45] tracking-[-0.02em] text-foreground/75 lg:mt-5">
              {lang === "id"
                ? "Website institusi, PPDB, CBT, HRIS, hingga chatbot dan knowledge base internal berbasis dokumen resmi lembaga."
                : "Institutional portals, admissions, CBT, HRIS, plus document-grounded internal AI assistants."}
            </p>

            {/* Codex illo-frame 3D mock + Parallax */}
            <ParallaxLayer range={14}>
              <SpatialCard3D maxTilt={4} className="mt-6 lg:mt-8 rounded-[18px]">
              <div className="illo-frame relative overflow-hidden rounded-[18px] bg-[#f2f2f2] p-4 font-satoshi shadow-[0px_4.4px_26.4px_0px_rgba(0,0,0,0.08)] dark:bg-[#1f1f1f]">
                <BklitTelemetryHUD
                  title="DSKR // LIVE STACK TELEMETRY"
                  metrics={[
                    { label: lang === "id" ? "Kategori" : "Services", value: "07", delta: "ACTIVE" },
                    { label: lang === "id" ? "Karya" : "Projects", value: "27", delta: "LIVE" },
                    { label: lang === "id" ? "Sektor" : "Sectors", value: "03", delta: "ID/EN" },
                  ]}
                />
                <div className="mt-3 rounded-xl border border-hairline bg-background p-4">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { name: "PPDB & Akademik", tag: "Pendidikan", status: "ACTIVE" },
                      { name: "AI Knowledge Base", tag: "AI & API", status: "24/7" },
                      { name: "HRIS & Inventaris", tag: "UMKM", status: "SYNC" },
                      { name: "Portal Filantropi", tag: "Yayasan", status: "AUDIT" },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-lg border border-hairline bg-card px-3 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-medium text-foreground">{item.name}</p>
                          <p className="font-mono text-[10px] text-foreground/50">{item.tag}</p>
                        </div>
                        <span className="rounded bg-foreground/5 px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground/80">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              </SpatialCard3D>
            </ParallaxLayer>
          </div>

          {/* Right Bento Stack with Real Visual Previews */}
          <div className="flex min-w-0 flex-col divide-y divide-hairline lg:min-h-[580px]">
            <div className="flex-1 overflow-hidden px-4 py-6 lg:px-7">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium tracking-[-0.03em] text-foreground/90">
                  {lang === "id" ? "Infrastruktur, Hardware & Colocation" : "Infrastructure, Hardware & Colocation"}
                </h3>
                <span className="font-mono text-[11px] text-foreground/50">03 · 04 · 05 · 07</span>
              </div>
              <p className="mt-2 text-sm leading-[1.45] text-foreground/75">
                {lang === "id"
                  ? "LAN/Wi-Fi, CCTV, pengadaan perangkat keras, cloud VPS, hingga penempatan server fisik di data center mitra."
                  : "LAN/Wi-Fi, CCTV, hardware procurement, cloud VPS, and partner data-center colocation."}
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-hairline bg-card">
                <div className="relative aspect-[16/7] w-full overflow-hidden">
                  <img
                    src="/images/hero-architecture.jpg"
                    alt="DSKR Enterprise Engineering & Infrastructure"
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-brand">
                    INFRASTRUCTURE &amp; COMMAND
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-2.5">
                  {[
                    { icon: Server, label: "Server & Colocation" },
                    { icon: ShieldCheck, label: "Network Security" },
                    { icon: Cpu, label: "Hardware & Smartboard" },
                    { icon: Layers, label: "Domain, SSL & VPS" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 rounded-md border border-hairline bg-background px-2.5 py-2 text-[11px] font-medium text-foreground"
                    >
                      <Icon className="size-3.5 shrink-0 text-foreground/70" />
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 px-4 py-6 lg:px-7">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-medium tracking-[-0.03em] text-foreground/90">
                  {lang === "id" ? "Pelatihan Tim & Dukungan Penuh" : "Staff Training & Continuous Support"}
                </h3>
                <span className="font-mono text-[11px] text-foreground/50">02 · SUPPORT</span>
              </div>
              <p className="mt-2 text-sm leading-[1.45] text-foreground/75">
                {lang === "id"
                  ? "Pelatihan AI & pengoperasian sistem memastikan teknologi benar-benar dipakai oleh guru, admin, dan staf."
                  : "AI & system training guarantees your teachers, admins, and staff adopt every tool smoothly."}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["AI Training", "System Training", "Handover SOP", "Continuous Support"].map((pill) => (
                  <span
                    key={pill}
                    className="rounded border border-hairline bg-accent px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 5-TAB SOLUTION EXPLORER (See our API in action) */}
      <section className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Lihat arsitektur layanan" : "See our capabilities"}
          line2={lang === "id" ? "dalam praktik nyata" : "in action"}
          description={
            lang === "id"
              ? "Pilih kategori layanan dan sektor untuk melihat ruang lingkup teknis serta hasil serah terima yang DSKR rancang."
              : "Switch service categories and sectors to inspect deliverables and system architecture tailored by DSKR."
          }
        />

        <div>
          {/* Sliding 5-Tab Bar */}
          <div
            role="tablist"
            aria-label={lang === "id" ? "Kategori Layanan" : "Service Categories"}
            className="relative mt-[42px] grid grid-cols-2 gap-px border-y border-hairline bg-hairline lg:grid-cols-5"
          >
            <span
              aria-hidden="true"
              style={{
                width: "calc((100% - 4px) / 5)",
                transform: `translateX(calc(${activeTab} * (100% + 1px)))`,
              }}
              className="pointer-events-none absolute left-0 top-0 z-10 hidden h-full bg-accent transition-transform duration-500 ease-[var(--ease-codex)] lg:block dark:bg-[#292929]"
            />
            {tabServices.map((srv, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={srv.slug}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`relative z-20 flex min-h-[56px] sm:min-h-[64px] cursor-pointer items-center justify-center gap-2 px-3 text-xs font-medium uppercase tracking-[-0.24px] transition-colors max-lg:last:col-span-2 ${
                    isSelected
                      ? "bg-accent text-foreground lg:bg-transparent dark:bg-[#292929] lg:dark:bg-transparent"
                      : "bg-background text-foreground/60 hover:text-foreground"
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${isSelected ? "bg-brand" : "bg-foreground/20"}`} />
                  <span>{srv.shortTitle[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Tab Panel */}
          <div className="border-b border-hairline bg-card/50 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "edu", label: { id: "Pendidikan", en: "Education" } },
                    { id: "umkm", label: { id: "UMKM", en: "MSMEs" } },
                    { id: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActiveSectorFilter(pill.id)}
                    className={`rounded border px-3 py-1 font-mono text-xs transition-colors ${
                      activeSectorFilter === pill.id
                        ? "border-foreground bg-foreground text-background"
                        : "border-hairline bg-background text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {pill.label[lang]}
                  </button>
                ))}
              </div>
              <Link prefetch={false}
                href={`/layanan/${selectedService.slug}/`}
                className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
              >
                {lang === "id" ? "Detail layanan" : "Service details"}
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-brand px-2 py-0.5 font-mono text-xs font-semibold text-brand-foreground">
                    {selectedService.num}
                  </span>
                  <h3 className="text-xl font-medium tracking-[-0.03em] text-foreground">
                    {selectedService.title[lang]}
                  </h3>
                </div>
                <p className="text-sm leading-[1.55] text-foreground/75">
                  {selectedService.summary[lang]}
                </p>
                <p className="rounded-md border border-hairline bg-background px-3 py-2 text-xs text-foreground/80">
                  {sectorContextNote[lang]}
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedService.subItems.slice(0, 4).map((sub) => (
                    <div
                      key={sub.name}
                      className="rounded-md border border-hairline bg-background p-3"
                    >
                      <p className="text-xs font-medium text-foreground">{sub.name}</p>
                      <p className="mt-1 text-[11px] leading-[1.4] text-foreground/60">
                        {sub.desc[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <SpatialCard3D maxTilt={4} className="lg:col-span-6 h-full rounded-xl">
                <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-hairline bg-[#111111] p-4 sm:p-5 text-white">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <Terminal className="size-4 shrink-0 text-brand" />
                      <span className="truncate font-mono text-xs text-white/80">
                        {selectedService.codeSnippetTitle}
                      </span>
                    </div>
                    <span className="shrink-0 rounded bg-brand/20 px-2 py-0.5 font-mono text-[10px] text-brand">
                      BLUEPRINT
                    </span>
                  </div>
                  <pre className="my-5 max-w-full overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-[1.6] text-white/90">
                    <code>{selectedService.codeSnippet}</code>
                  </pre>
                  <div className="border-t border-white/10 pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      {lang === "id" ? "Deliverables Utama" : "Key Deliverables"}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {selectedService.deliverables.map((d, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-white/85">
                          <CheckCircle2 className="size-3.5 shrink-0 text-brand" />
                          <span>{d[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpatialCard3D>
            </div>
          </div>

          {/* 3D Isometric Interactive Architecture Stage + Parallax */}
          <div className="border-b border-hairline p-4 sm:p-6 lg:p-8">
            <ParallaxLayer range={14}>
              <ParallaxSectionReveal>
                <ArchStack3D context="home" />
              </ParallaxSectionReveal>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* SECTION 4: DIGITAL READINESS BENCHMARK (#benchmarks) */}
      <section id="benchmarks" className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Sudah online," : "Connected online,"}
          line2={lang === "id" ? "belum sepenuhnya digital" : "not yet fully digital"}
          description={
            lang === "id"
              ? "Berdasarkan data rujukan APJII, IMDI (Databoks), dan BRIN dalam profil perusahaan DSKR: akses internet tinggi belum sejalan dengan kecakapan sistem dan keamanan digital."
              : "Verified indicators from APJII, IMDI, and BRIN show high internet penetration alongside significant digital maturity and security gaps."
          }
        />

        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline md:grid-cols-3">
          {DIGITAL_BENCHMARKS.map((item) => (
            <div
              key={item.source}
              className="flex min-h-[260px] flex-col justify-between bg-background px-[18px] py-[20px]"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-foreground/50">
                  {item.source} · {item.label[lang]}
                </p>
                <p className="mt-2 flex items-baseline gap-2 font-satoshi text-[42px] font-medium leading-[1.15] tracking-[-0.04em] text-foreground">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-foreground/70">{item.sub[lang]}</p>
                <p className="mt-3 text-sm leading-[1.45] text-foreground/65">{item.note[lang]}</p>
              </div>

              <div className="mt-6">
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.barPercent}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 90, damping: 20 }}
                    className="h-full rounded-full bg-foreground"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-px border-b border-hairline bg-hairline md:grid-cols-2">
          {SECURITY_METRICS.map((sec) => (
            <div
              key={sec.value}
              className="flex items-center justify-between bg-card px-[18px] py-4"
            >
              <span className="text-sm text-foreground/80">{sec.label[lang]}</span>
              <span className="rounded bg-brand px-2.5 py-0.5 font-mono text-xs font-semibold text-brand-foreground">
                {sec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: TARGET SECTORS & PORTFOLIO HIGHLIGHTS (4-col hairline grid) */}
      <section id="sectors" className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Tiga sektor fokus" : "Three core sectors"}
          line2={lang === "id" ? "dengan karya terukur" : "backed by live work"}
          description={
            lang === "id"
              ? "Dari institusi pendidikan, pelaku UMKM, hingga lembaga filantropi—lihat bagaimana pengalaman para pendiri bekerja di lapangan."
              : "From educational institutions to MSMEs and nonprofits—explore verified solutions built by DSKR's founders."
          }
        />

        {/* 3 Target Market Pillars with Real Sector Previews */}
        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-3">
          {TARGET_MARKETS.map((m, idx) => {
            const sectorImages = [
              "/images/showcase-school.jpg",
              "/images/showcase-business.jpg",
              "/images/showcase-philanthropy.jpg",
            ];
            return (
              <SpatialCard3D key={m.tier.en} maxTilt={4} className="h-full bg-background">
                <div className="flex h-full flex-col justify-between bg-background p-5 lg:p-6">
                  <div>
                    <div className="mb-4 overflow-hidden rounded-lg border border-hairline bg-card">
                      <img
                        src={sectorImages[idx]}
                        alt={m.title[lang]}
                        className="aspect-[16/9] w-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                    <span className="inline-block rounded bg-secondary px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground/70">
                      {m.tier[lang]}
                    </span>
                    <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-foreground">
                      {m.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.5] text-foreground/70">{m.desc[lang]}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                    {m.examples.map((ex) => (
                      <span
                        key={ex}
                        className="rounded border border-hairline bg-card px-2 py-0.5 font-mono text-[11px] text-foreground/75"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </SpatialCard3D>
            );
          })}
        </div>

        {/* Complete 27-Project Live Visual Portfolio Showcase */}
        <div className="border-b border-hairline bg-card/30">
          <div className="flex flex-col gap-3 border-b border-hairline bg-background px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                {lang === "id" ? "27 KARYA LANGSUNG + PREVIEW HALAMAN" : "27 LIVE WORKS + PAGE PREVIEWS"}
              </span>
              <p className="mt-1.5 text-xs text-foreground/70">
                {lang === "id"
                  ? "Klik kartu proyek untuk membuka halaman langsung pada tab baru."
                  : "Click any project card to inspect the live webpage in a new tab."}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {portfolioCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setPortfolioFilter(cat.key)}
                  className={`rounded px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    portfolioFilter === cat.key
                      ? "bg-primary text-primary-foreground"
                      : "border border-hairline bg-background text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {cat.label[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 lg:grid-cols-3">
            {visiblePortfolio.map((proj) => (
              <PortfolioCard key={proj.id} project={proj} lang={lang} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-b border-hairline bg-card/60 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span className="text-foreground/65">
            {lang === "id"
              ? "Catatan: Portofolio merupakan rekam jejak profesional para pendiri (bukan klaim proyek resmi badan usaha DSKR)."
              : "Note: Portfolio items represent founders' professional track records and contributions."}
          </span>
          <Link prefetch={false}
            href="/portofolio/"
            className="inline-flex min-h-[40px] shrink-0 items-center font-mono font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
          >
            {lang === "id" ? "Buka halaman portofolio lengkap →" : "Open full portfolio page →"}
          </Link>
        </div>
      </section>

      {/* SECTION 6: 7-STAGE COLLABORATION WORKFLOW SWITCHER (Built to plug into anything) */}
      <section id="workflow" className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Alur kerja sama" : "Structured delivery"}
          line2={lang === "id" ? "sistematis dan terukur" : "from day one"}
          description={
            lang === "id"
              ? "Tujuh tahapan kolaboratif memastikan setiap sistem, infrastruktur, dan pelatihan benar-benar menjawab kebutuhan lapangan."
              : "Seven transparent stages keep every software build, infrastructure rollout, and training program aligned."
          }
        />

        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12">
          <div className="min-w-0 divide-y divide-hairline bg-background lg:col-span-5">
            {WORKFLOW_STEPS.map((st, idx) => {
              const active = activeStep === idx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex w-full cursor-pointer items-start gap-4 px-5 py-4 text-left transition-colors ${
                    active ? "bg-accent dark:bg-[#242424]" : "bg-background hover:bg-card"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded font-mono text-[11px] font-semibold ${
                      active
                        ? "bg-brand text-brand-foreground"
                        : "bg-secondary text-foreground/65"
                    }`}
                  >
                    {st.step}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{st.title[lang]}</p>
                    {active ? (
                      <p className="mt-1 text-xs leading-[1.45] text-foreground/70">
                        {st.desc[lang]}
                      </p>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-dash-grid flex flex-col justify-between bg-background p-6 lg:col-span-7 lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-xs font-semibold text-brand-foreground">
                STAGE {WORKFLOW_STEPS[activeStep].step} / 07
              </span>
              <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-foreground">
                {WORKFLOW_STEPS[activeStep].title[lang]}
              </h3>
              <p className="mt-3 max-w-[480px] text-base leading-[1.55] text-foreground/75">
                {WORKFLOW_STEPS[activeStep].desc[lang]}
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-hairline bg-card p-5">
              <div className="flex items-center justify-between text-xs text-foreground/55">
                <span className="font-mono uppercase">
                  {lang === "id" ? "Progres Siklus Proyek" : "Project Lifecycle Progress"}
                </span>
                <span className="font-mono">
                  {Math.round(((activeStep + 1) / WORKFLOW_STEPS.length) * 100)}%
                </span>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1.5">
                {WORKFLOW_STEPS.map((s, idx) => (
                  <div
                    key={s.step}
                    className={`h-2 rounded-sm transition-colors ${
                      idx <= activeStep ? "bg-brand" : "bg-hairline"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-foreground/60">
                  {lang === "id"
                    ? "Tahap konsultasi awal tidak mengikat."
                    : "Initial consultation carries zero obligation."}
                </span>
                <Link prefetch={false}
                  href="/kontak/"
                  className="font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
                >
                  {lang === "id" ? "Mulai Tahap 01 →" : "Start Stage 01 →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
