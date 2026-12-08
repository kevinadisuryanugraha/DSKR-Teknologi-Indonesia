"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Cpu,
  Layers,
  Minus,
  Plus,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  FAQ_ITEMS,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  SCOPE_PACKAGES,
  SERVICES,
  WORKFLOW_STEPS,
} from "@/data/site";
import { useApp } from "./Providers";
import { MarqueeBanner, SectionHeader } from "./CodexPrimitives";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "./Arch3D";
import { PortfolioCard } from "./PortfolioCard";
import { ParallaxLayer, ParallaxSectionReveal } from "./ScrollParallax";
import { ExecutiveCTA } from "./ExecutiveCTA";

type HomePortfolioFilter = "featured" | "all" | PortfolioProject["category"];

const FEATURED_NINE_IDS = ["01", "04", "05", "03", "09", "14", "02", "22", "24"];

export function HomeBottomSections() {
  const { lang } = useApp();

  // Section 5: Unified Services & Architecture State
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeSectorFilter, setActiveSectorFilter] = useState<"edu" | "umkm" | "philanthropy">("edu");
  const selectedService = SERVICES[activeServiceIdx] || SERVICES[0];

  // Section 6: Curated Portfolio + Full Category Switcher
  const [portfolioFilter, setPortfolioFilter] = useState<HomePortfolioFilter>("featured");

  // Section 7: 7-Stage Workflow & Partnership Scope Builder
  const [activeStep, setActiveStep] = useState(0);
  const [selectedSector, setSelectedSector] = useState<"edu" | "umkm" | "philanthropy">("edu");
  const [selectedModules, setSelectedModules] = useState<string[]>([]);

  // Section 8: Quick FAQ Accordion
  const [openFaq, setOpenFaq] = useState(0);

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

  const portfolioTabs: { key: HomePortfolioFilter; label: { id: string; en: string } }[] = [
    { key: "featured", label: { id: "Pilihan Unggulan (9)", en: "Featured (9)" } },
    { key: "all", label: { id: `Semua Karya (${PORTFOLIO_PROJECTS.length})`, en: `All Works (${PORTFOLIO_PROJECTS.length})` } },
    { key: "edtech", label: { id: "Pendidikan", en: "EdTech" } },
    { key: "enterprise", label: { id: "Enterprise & Sistem", en: "Enterprise" } },
    { key: "business", label: { id: "Website Bisnis", en: "Business Web" } },
    { key: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
    { key: "emerging", label: { id: "AI & Web3", en: "AI & Emerging" } },
  ];

  const visiblePortfolio = useMemo(() => {
    if (portfolioFilter === "featured") {
      return PORTFOLIO_PROJECTS.filter((p) => FEATURED_NINE_IDS.includes(p.id));
    }
    if (portfolioFilter === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);
  }, [portfolioFilter]);

  const toggleModule = (slug: string) => {
    setSelectedModules((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const marqueeItems =
    lang === "id"
      ? [
          "One-Stop IT Solution",
          "Solusi Dapat Disesuaikan (Customizable)",
          "Alur Kerja Sama 7 Tahap",
          "Dukungan Teknis Berkelanjutan",
          "Pendidikan · UMKM · Filantropi",
        ]
      : [
          "One-Stop IT Solution",
          "Customizable Solutions",
          "7-Stage Collaborative Workflow",
          "Continuous Technical Support",
          "Education · MSMEs · Philanthropy",
        ];

  return (
    <>
      {/* SECTION 5: UNIFIED CAPABILITIES & TECHNICAL ARCHITECTURE HUB (#services) */}
      <section id="services" className="bg-background pt-24 lg:pt-36">
        <SectionHeader
          line1={lang === "id" ? "Tujuh layanan terpadu" : "Seven core capabilities"}
          line2={lang === "id" ? "dalam satu arsitektur" : "in one unified stack"}
          description={
            lang === "id"
              ? "Pilih kategori layanan untuk meninjau modul teknis, blueprint arsitektur, hasil serah terima, dan dukungan infrastruktur hulu-ke-hilir."
              : "Switch any of our seven service lines to inspect technical deliverables, blueprints, and end-to-end infrastructure execution."
          }
        />

        {/* Ecosystem Command Overview + Infrastructure Visual */}
        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12">
          <div className="bg-background p-5 lg:col-span-5 lg:p-6">
            <BklitTelemetryHUD
              title="DSKR // ONE-STOP STACK MATRIX"
              metrics={[
                { label: lang === "id" ? "Layanan" : "Services", value: "07", delta: "ACTIVE" },
                { label: lang === "id" ? "Integrasi" : "Stages", value: "07", delta: "SOP" },
                { label: lang === "id" ? "Sektor" : "Sectors", value: "03", delta: "ID/EN" },
              ]}
            />
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { icon: Server, label: "Server & Colocation" },
                { icon: ShieldCheck, label: "Network Security" },
                { icon: Cpu, label: "Hardware & Smartboard" },
                { icon: Layers, label: "Domain, SSL & VPS" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-lg border border-hairline bg-card px-3 py-2.5 text-xs font-medium text-foreground"
                >
                  <Icon className="size-3.5 shrink-0 text-foreground/70" />
                  <span className="truncate">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between bg-background p-5 lg:col-span-7 lg:p-6">
            <div className="relative aspect-[16/7] w-full overflow-hidden rounded-xl border border-hairline bg-card">
              <img
                src="/images/hero-architecture.webp"
                alt="DSKR Enterprise Engineering & Infrastructure"
                className="size-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08162E]/85 via-[#08162E]/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#08162E]/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  INFRASTRUCTURE · SOFTWARE · APPLIED AI
                </span>
                <Link
                  prefetch={false}
                  href="/layanan/"
                  className="inline-flex items-center gap-1 rounded bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#012048] transition-colors hover:bg-brand hover:text-brand-foreground"
                >
                  {lang === "id" ? "Direktori 7 Layanan" : "All 7 Services"}
                  <ArrowUpRight className="size-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* All 7 Service Tabs */}
        <div
          role="tablist"
          aria-label={lang === "id" ? "Pilih 7 Kategori Layanan" : "Select 7 Service Categories"}
          className="grid grid-cols-2 gap-px border-b border-hairline bg-hairline sm:grid-cols-4 lg:grid-cols-7"
        >
          {SERVICES.map((srv, idx) => {
            const active = activeServiceIdx === idx;
            return (
              <button
                key={srv.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveServiceIdx(idx)}
                className={`flex min-w-0 cursor-pointer flex-col items-start justify-between gap-1 px-3.5 py-3.5 text-left transition-colors ${
                  active
                    ? "bg-[#012048] text-white"
                    : "bg-background text-foreground/75 hover:bg-card hover:text-foreground"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    active ? "text-[#FCA5A5]" : "text-foreground/65"
                  }`}
                >
                  {srv.num}
                </span>
                <span className="line-clamp-2 text-xs font-medium tracking-[-0.02em]">
                  {srv.shortTitle[lang]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Service Details + Terminal Blueprint */}
        <div className="border-b border-hairline bg-card/50 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "edu", label: { id: "Pendidikan", en: "Education" } },
                  { id: "umkm", label: { id: "UMKM", en: "MSMEs" } },
                  { id: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
                ] as const
              ).map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSectorFilter(sec.id)}
                  className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                    activeSectorFilter === sec.id
                      ? "bg-primary text-primary-foreground"
                      : "border border-hairline bg-background text-foreground/65 hover:text-foreground"
                  }`}
                >
                  {sec.label[lang]}
                </button>
              ))}
            </div>

            <Link
              prefetch={false}
              href={`/layanan/${selectedService.slug}/`}
              className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
            >
              {lang === "id" ? "Detail lengkap layanan" : "Full service spec"}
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
                    key={sub.name.en}
                    className="rounded-md border border-hairline bg-background p-3"
                  >
                    <p className="text-xs font-medium text-foreground">{sub.name[lang]}</p>
                    <p className="mt-1 text-[11px] leading-[1.4] text-foreground/65">
                      {sub.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <SpatialCard3D maxTilt={4} className="h-full rounded-xl lg:col-span-6">
              <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#08162E] p-4 text-white sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Terminal className="size-4 shrink-0 text-[#93C5FD]" />
                    <span className="truncate font-mono text-xs text-white/85">
                      {selectedService.codeSnippetTitle}
                    </span>
                  </div>
                  <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#93C5FD]">
                    BLUEPRINT
                  </span>
                </div>
                <pre className="my-5 max-w-full overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-[1.6] text-white/90">
                  <code>{selectedService.codeSnippet}</code>
                </pre>
                <div className="border-t border-white/15 pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    {lang === "id" ? "Deliverables Utama" : "Key Deliverables"}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {selectedService.deliverables.map((d, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="size-3.5 shrink-0 text-[#93C5FD]" />
                        <span>{d[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpatialCard3D>
          </div>
        </div>

        {/* 3D Interactive Real Visual Architecture Stack */}
        <div className="border-b border-hairline p-4 sm:p-6 lg:p-8">
          <ParallaxLayer range={14}>
            <ParallaxSectionReveal>
              <ArchStack3D context="home" />
            </ParallaxSectionReveal>
          </ParallaxLayer>
        </div>
      </section>

      {/* SECTION 6: PROOF IN PRODUCTION — CURATED FEATURED 9 + 27 PORTFOLIO CATALOG (#portfolio) */}
      <section id="portfolio" className="bg-background pt-24 lg:pt-36">
        <SectionHeader
          line1={lang === "id" ? "Rekam jejak produksi" : "Proven in production,"}
          line2={lang === "id" ? "yang dapat Anda uji langsung" : "verifiable live work"}
          description={
            lang === "id"
              ? "Tinjau pratinjau antarmuka langsung dari karya profesional para pendiri DSKR. Mulai dari 9 sorotan sektoral atau buka seluruh 27 proyek aktif."
              : "Inspect live webpage previews from DSKR founders' professional track record—curated highlights (9) or expand all 27 live works."
          }
        />

        <div className="mt-10 border-y border-hairline bg-card/30">
          <div className="flex flex-col gap-3 border-b border-hairline bg-background px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {portfolioTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPortfolioFilter(tab.key)}
                  className={`rounded px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    portfolioFilter === tab.key
                      ? "bg-primary text-primary-foreground"
                      : "border border-hairline bg-background text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {tab.label[lang]}
                </button>
              ))}
            </div>

            <Link
              prefetch={false}
              href="/portofolio/"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4"
            >
              {lang === "id" ? "Katalog Lengkap 27 Karya & Pencarian" : "Full 27-Work Catalog & Search"}
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 lg:grid-cols-3">
            {visiblePortfolio.map((proj) => (
              <PortfolioCard key={proj.id} project={proj} lang={lang} />
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-hairline bg-card/60 px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="text-foreground/65">
              {lang === "id"
                ? "Batas klaim transparan: Bagian dari 33 proyek rekam jejak profesional & kontribusi pendiri (27 situs web aktif + implementasi server/sistem internal seperti Zamzami Server)."
                : "Attribution transparency: Part of 33 founder track-record projects (27 live web portals plus internal server/system rollouts like Zamzami Server)."}
            </span>
            {portfolioFilter === "featured" ? (
              <button
                type="button"
                onClick={() => setPortfolioFilter("all")}
                className="shrink-0 cursor-pointer font-mono font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4"
              >
                {lang === "id" ? "Tampilkan Semua 27 di Sini →" : "Expand All 27 Here →"}
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* SECTION 7: ALUR KERJA SAMA 7 TAHAP & SIMULASI SKEMA PROYEK (#workflow + #partnership) */}
      <section id="workflow" className="bg-background pt-24 lg:pt-36">
        <SectionHeader
          line1={lang === "id" ? "Alur kerja terstruktur" : "Structured delivery"}
          line2={lang === "id" ? "& skema kerja sama fleksibel" : "& flexible engagement"}
          description={
            lang === "id"
              ? "Tujuh tahapan kolaboratif yang jelas dari analisis kebutuhan hingga maintenance, dipadukan simulasi paket sesuai kapasitas institusi."
              : "Seven transparent workflow stages paired with flexible partnership tiers tailored to your budget and timeline."
          }
        />

        {/* Part A: 7-Stage Workflow */}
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
              <div className="flex items-center justify-between text-xs text-foreground/65">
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
                <span className="text-xs text-foreground/65">
                  {lang === "id"
                    ? "Tahap konsultasi awal tidak mengikat."
                    : "Initial consultation carries zero obligation."}
                </span>
                <Link
                  prefetch={false}
                  href="/kontak/"
                  className="font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
                >
                  {lang === "id" ? "Mulai Tahap 01 →" : "Start Stage 01 →"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Interactive Partnership Scope Estimator (#partnership) */}
        <div id="partnership" className="relative border-b border-hairline px-4 py-12 lg:px-8 lg:py-16">
          <div aria-hidden="true" className="bg-dash-grid-subtle pointer-events-none absolute inset-0" />

          <div className="relative mx-auto mb-10 max-w-[960px] rounded-xl border border-hairline bg-background p-4 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                  {lang === "id" ? "Simulasi Kombinasi Layanan" : "Interactive Scope Builder"}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedModules.length > 0
                    ? `${selectedModules.length} ${
                        lang === "id" ? "kategori layanan dipilih" : "service categories selected"
                      }`
                    : lang === "id"
                      ? "Belum memilih — dan itu tidak masalah"
                      : "Nothing selected yet — that is fine"}
                </p>
                <p className="mt-1 max-w-[420px] text-[11px] leading-snug text-foreground/65">
                  {lang === "id"
                    ? "Kategori di bawah hanya untuk menyusun estimasi. Konsultasi awal tetap jalan tanpa memilih apa pun."
                    : "Categories below only shape the estimate. The first consultation runs without picking anything."}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "edu", label: { id: "Pendidikan", en: "Education" } },
                    { id: "umkm", label: { id: "UMKM", en: "MSME" } },
                    { id: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
                  ] as const
                ).map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedSector(sec.id)}
                    className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                      selectedSector === sec.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground/75 hover:text-foreground"
                    }`}
                  >
                    {sec.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedModules([])}
                aria-pressed={selectedModules.length === 0}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedModules.length === 0
                    ? "border-foreground bg-brand text-brand-foreground"
                    : "border-hairline bg-card text-foreground/75 hover:text-foreground"
                }`}
              >
                {lang === "id" ? "Belum tahu — bantu pilihkan" : "Not sure — advise me"}
              </button>
              {SERVICES.map((srv) => {
                const active = selectedModules.includes(srv.slug);
                return (
                  <button
                    key={srv.slug}
                    type="button"
                    onClick={() => toggleModule(srv.slug)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-foreground bg-brand text-brand-foreground"
                        : "border-hairline bg-card text-foreground/75 hover:text-foreground"
                    }`}
                  >
                    {srv.num} · {srv.shortTitle[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <ParallaxSectionReveal>
            <div className="relative mx-auto grid max-w-[1040px] grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
              {SCOPE_PACKAGES.map((pkg) => (
                <ParallaxLayer
                  key={pkg.id}
                  range={pkg.highlighted ? 16 : 8}
                  className="h-full"
                >
                  <SpatialCard3D
                    maxTilt={pkg.highlighted ? 6 : 4}
                    className="h-full w-full rounded-[16px]"
                  >
                    <div
                      className={`flex h-full w-full flex-col justify-between rounded-[16px] border px-5 py-6 ${
                        pkg.highlighted
                          ? "border-foreground bg-background shadow-[0_20px_50px_-15px_rgba(0,0,0,0.12)] ring-2 ring-brand"
                          : "border-hairline bg-background"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/65">
                            {pkg.badge[lang]}
                          </span>
                          {pkg.highlighted ? (
                            <span className="size-2.5 rounded-full bg-brand ring-4 ring-brand/30" />
                          ) : null}
                        </div>
                        <h3 className="mt-3 text-xl font-medium tracking-[-0.03em] text-foreground">
                          {pkg.name[lang]}
                        </h3>
                        <p className="mt-1.5 text-sm leading-[1.45] text-foreground/65">
                          {pkg.subtitle[lang]}
                        </p>

                        <div className="mt-5 border-t border-hairline pt-4">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                            {lang === "id" ? "Cakupan Utama" : "Included Scope"}
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {pkg.features[lang].map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2.5 text-xs leading-[1.45] text-foreground/85"
                              >
                                <Check className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <Link
                        prefetch={false}
                        href={`/kontak/?paket=${pkg.id}&sektor=${selectedSector}&layanan=${selectedModules.join(",")}`}
                        className={`mt-7 flex h-11 items-center justify-center rounded-md text-xs font-semibold transition-opacity hover:opacity-90 ${
                          pkg.highlighted
                            ? "bg-primary text-primary-foreground"
                            : "border border-hairline bg-card text-foreground hover:bg-accent"
                        }`}
                      >
                        {lang === "id" ? "Susun Proposal Skema Ini →" : "Scope This Partnership →"}
                      </Link>
                    </div>
                  </SpatialCard3D>
                </ParallaxLayer>
              ))}
            </div>
          </ParallaxSectionReveal>
        </div>
      </section>

      {/* SECTION 8: OBJECTION HANDLING (PRE-FAQ) + MARQUEE + EXECUTIVE CTA */}
      <section className="bg-background pt-20 lg:pt-28">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                {lang === "id" ? "Klarifikasi Sebelum Konsultasi" : "Pre-Consultation FAQ"}
              </span>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl">
                {lang === "id" ? "Pertanyaan umum mitra institusi" : "Common partner questions"}
              </h2>
            </div>
            <Link
              prefetch={false}
              href="/faq/"
              className="font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
            >
              {lang === "id" ? "Lihat semua FAQ →" : "Read full FAQ →"}
            </Link>
          </div>

          <div className="divide-y divide-hairline border-b border-hairline">
            {FAQ_ITEMS.slice(0, 4).map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <button
                  key={item.q.en}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(idx)}
                  className="flex w-full cursor-pointer flex-col py-4 text-left transition-colors hover:bg-card/50 sm:px-2"
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-sm font-medium text-foreground sm:text-base">
                      {item.q[lang]}
                    </span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded border border-hairline text-foreground/70">
                      {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 max-w-[780px] overflow-hidden text-xs leading-[1.55] text-foreground/70 sm:text-sm"
                      >
                        {item.a[lang]}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-16">
          <MarqueeBanner items={marqueeItems} />
        </div>

        <ExecutiveCTA context="home" />
      </section>
    </>
  );
}
