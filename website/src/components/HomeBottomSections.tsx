"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import {
  ADVANTAGES,
  COMPANY_VALUES,
  FOUNDERS,
  PORTFOLIO_PROJECTS,
  SCOPE_PACKAGES,
  SERVICES,
  TARGET_MARKETS,
} from "@/data/site";
import { useApp } from "./Providers";
import {
  EndpointPixelGrid,
  KineticText,
  MarqueeBanner,
  SectionHeader,
} from "./CodexPrimitives";
import { SpatialCard3D } from "./Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "./ScrollParallax";

export function HomeBottomSections() {
  const { lang } = useApp();
  const [selectedFounder, setSelectedFounder] = useState(0);
  const [selectedSector, setSelectedSector] = useState<"edu" | "umkm" | "philanthropy">("edu");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "custom-system-development",
    "domain-hosting",
  ]);
  const [openCoverage, setOpenCoverage] = useState(0);

  const toggleModule = (slug: string) => {
    setSelectedModules((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const coverageItems = [
    {
      title: lang === "id" ? "7 Kategori Layanan Terintegrasi" : "7 Integrated Service Categories",
      desc:
        lang === "id"
          ? "Custom System Development, IT Training, IT Infrastructure, Hardware Procurement, Domain & Hosting, AI & API Solutions, serta Server Colocation."
          : "Custom System Development, IT Training, IT Infrastructure, Hardware Procurement, Domain & Hosting, AI & API Solutions, and Server Colocation.",
    },
    {
      title: lang === "id" ? "27+ Rekam Jejak Proyek Nyata" : "27+ Verified Founder Projects",
      desc:
        lang === "id"
          ? "Mencakup EdTech, sistem manajemen operasional, website bisnis, lembaga filantropi, serta eksplorasi teknologi AI dan infrastruktur."
          : "Spanning EdTech, enterprise management systems, corporate websites, philanthropy portals, and AI/emerging infrastructure.",
    },
    {
      title: lang === "id" ? "4 Pendiri Lintas Kompetensi" : "4 Cross-Disciplinary Founders",
      desc:
        lang === "id"
          ? "Strategi bisnis (Suhandi), infrastruktur server (Dhayu Setiawan), software & AI (Kevin Sanjaya), serta implementasi lapangan (Ridwan Anjasmara)."
          : "Strategy (Suhandi), infrastructure (Dhayu Setiawan), software & AI (Kevin Sanjaya), and technical operations (Ridwan Anjasmara).",
    },
    {
      title: lang === "id" ? "3 Sektor Dampak Utama" : "3 Core Impact Sectors",
      desc:
        lang === "id"
          ? "Pendidikan (sekolah, madrasah, pesantren), pelaku UMKM berkembang, serta lembaga amil zakat, wakaf, dan yayasan sosial."
          : "Educational institutions, growing MSMEs, and philanthropic/nonprofit organizations.",
    },
  ];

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

  const activeFounder = FOUNDERS[selectedFounder];

  return (
    <>
      {/* SECTION 7: FOUNDERS EDITORIAL PROOF (Codex powers industry leaders) */}
      <section id="founders" className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Empat pendiri," : "Four founders,"}
          line2={lang === "id" ? "satu tanggung jawab penuh" : "one accountable team"}
          description={
            lang === "id"
              ? "DSKR Teknologi Indonesia dibangun atas kolaborasi empat pendiri dengan keahlian saling melengkapi dari hulu ke hilir."
              : "DSKR is built by four complementary partners spanning strategy, infrastructure, software engineering, and field support."
          }
        />

        <div className="mt-10 border-y border-hairline bg-[#111111] text-white">
          <div className="grid gap-px bg-white/10 lg:grid-cols-12">
            {/* Founder Selector Tabs */}
            <div className="grid min-w-0 grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {FOUNDERS.map((f, idx) => {
                const isSelected = selectedFounder === idx;
                return (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setSelectedFounder(idx)}
                    className={`flex min-w-0 cursor-pointer items-center justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5 text-left transition-colors ${
                      isSelected ? "bg-[#1d1d1d]" : "bg-[#111111] hover:bg-[#181818]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded font-mono text-xs font-bold ${
                          isSelected
                            ? "bg-brand text-brand-foreground"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        {f.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">{f.name}</p>
                        <p className="truncate font-mono text-[11px] uppercase tracking-wider text-white/50">
                          {f.role}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`size-4 shrink-0 transition-opacity ${
                        isSelected ? "text-brand opacity-100" : "opacity-30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Founder Detail Panel */}
            <div className="flex min-w-0 flex-col justify-between bg-[#141414] p-5 sm:p-6 lg:col-span-7 lg:p-10">
              <div>
                <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                  {activeFounder.role}
                </span>
                <blockquote className="mt-6 max-w-[580px] text-xl font-medium leading-[1.35] tracking-[-0.02em] text-white sm:text-2xl">
                  “{activeFounder.bio[lang]}”
                </blockquote>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeFounder.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/15 px-2.5 py-1 font-mono text-[11px] text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link prefetch={false}
                  href="/tentang/"
                  className="font-mono text-xs font-medium text-brand underline underline-offset-4"
                >
                  {lang === "id" ? "Profil lengkap perusahaan →" : "Full company profile →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: ADVANTAGES & COMPANY VALUES (3-column hairline grid) */}
      <section className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Fokus pada misi Anda," : "Ship your mission,"}
          line2={lang === "id" ? "kami urus teknologinya" : "not IT headaches"}
          description={
            lang === "id"
              ? "Lima keunggulan operasional dan tiga nilai inti yang memandu setiap implementasi DSKR."
              : "Five competitive strengths and three core values guiding every DSKR engagement."
          }
        />

        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-3">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.num}
              className="flex min-h-[240px] flex-col justify-between bg-background px-5 py-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-medium leading-[1.3] tracking-[-0.03em] text-foreground">
                  {adv.title[lang]}
                </h3>
                <span className="flex size-7 shrink-0 items-center justify-center rounded bg-[#292929] font-mono text-[11px] font-semibold text-brand">
                  {adv.num}
                </span>
              </div>
              <p className="mt-8 text-sm leading-[1.5] text-foreground/75">{adv.desc[lang]}</p>
            </div>
          ))}

          {/* 6th Cell: 3 Core Company Values Summary */}
          <div className="flex min-h-[240px] flex-col justify-between bg-card px-5 py-6">
            <div>
              <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                {lang === "id" ? "3 NILAI PERUSAHAAN" : "3 CORE VALUES"}
              </span>
              <div className="mt-4 space-y-2.5">
                {COMPANY_VALUES.map((val) => (
                  <div key={val.num} className="flex items-baseline justify-between border-b border-hairline pb-2 last:border-b-0 last:pb-0">
                    <span className="text-sm font-medium text-foreground">{val.title[lang]}</span>
                    <span className="font-mono text-[11px] text-foreground/45">{val.num}</span>
                  </div>
                ))}
              </div>
            </div>
            <Link prefetch={false}
              href="/tentang/"
              className="mt-4 font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
            >
              {lang === "id" ? "Visi, Misi & Nilai →" : "Vision, Mission & Values →"}
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9: INTERACTIVE FLEXIBLE PARTNERSHIP & SCOPE ESTIMATOR (Codex Pricing Slot) */}
      <section id="partnership" className="bg-background pt-24 lg:pt-40">
        <SectionHeader
          line1={lang === "id" ? "Skema kerja sama" : "Flexible partnership"}
          line2={lang === "id" ? "fleksibel & terukur" : "built for your scale"}
          description={
            lang === "id"
              ? "Pilih sektor dan kombinasi layanan untuk menyusun rancangan scope proyek sebelum sesi konsultasi."
              : "Select your sector and service modules to shape your initial project brief before consulting."
          }
        />

        <div className="relative mt-10 border-y border-hairline px-4 py-12 lg:px-8 lg:py-16">
          <div aria-hidden="true" className="bg-dash-grid-subtle pointer-events-none absolute inset-0" />

          {/* Interactive Scope Selector Pills */}
          <div className="relative mx-auto mb-10 max-w-[960px] rounded-xl border border-hairline bg-background p-4 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
                  {lang === "id" ? "Simulasi Kombinasi Layanan" : "Interactive Scope Builder"}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedModules.length}{" "}
                  {lang === "id" ? "kategori layanan dipilih" : "service categories selected"}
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

          {/* 3 Codex-Style 3D Partnership Cards */}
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
                    className="w-full h-full rounded-[16px]"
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
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground/55">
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
                      <p className="font-mono text-[10px] uppercase tracking-wider text-foreground/45">
                        {lang === "id" ? "Cakupan Utama" : "Included Scope"}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {pkg.features[lang].map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs leading-[1.45] text-foreground/85">
                            <Check className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link prefetch={false}
                    href={`/kontak/?paket=${pkg.id}&sektor=${selectedSector}&layanan=${selectedModules.join(",")}`}
                    className={`mt-7 flex h-10 items-center justify-center rounded-md text-xs font-medium transition-opacity hover:opacity-90 ${
                      pkg.highlighted
                        ? "bg-primary text-primary-foreground"
                        : "border border-hairline bg-card text-foreground hover:bg-accent"
                    }`}
                  >
                    {lang === "id" ? "Diskusikan Skema Ini →" : "Discuss This Scope →"}
                  </Link>
                  </div>
                  </SpatialCard3D>
                </ParallaxLayer>
              ))}
            </div>
          </ParallaxSectionReveal>
        </div>
      </section>

      {/* SECTION 10: COMPREHENSIVE COVERAGE MATRIX */}
      <section className="bg-background pt-24 lg:pt-40">
        <div className="px-4 sm:px-5">
          <h2 className="text-[2rem] font-medium leading-none tracking-[-0.04em] sm:text-5xl sm:leading-[92%] lg:text-[3.5rem]">
            <span className="reveal-line block text-foreground/90">
              {lang === "id" ? "Cakupan teknologi" : "The most complete"}
            </span>
            <span className="reveal-line block text-foreground/50">
              {lang === "id" ? "paling menyeluruh" : "institutional coverage"}
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:min-h-[460px] lg:grid-cols-[1fr_420px]">
          {/* Left Visual Summary Canvas */}
          <div className="bg-dash-grid relative flex flex-col justify-between overflow-hidden bg-background p-6 lg:p-10">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { num: "07", label: lang === "id" ? "Kategori Layanan" : "Service Categories" },
                { num: String(PORTFOLIO_PROJECTS.length), label: lang === "id" ? "Karya Terverifikasi" : "Verified Works" },
                { num: String(FOUNDERS.length), label: lang === "id" ? "Pendiri Ahli" : "Specialist Founders" },
                { num: String(TARGET_MARKETS.length), label: lang === "id" ? "Sektor Utama" : "Core Sectors" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-hairline bg-background/95 p-4">
                  <p className="font-satoshi text-3xl font-medium tracking-[-0.04em] text-foreground">
                    {stat.num}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-foreground/60">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-hairline bg-background/95 p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
                {lang === "id" ? "Visi Perusahaan" : "Corporate Vision"}
              </p>
              <p className="mt-2 text-lg font-medium leading-[1.4] tracking-[-0.02em] text-foreground">
                {lang === "id"
                  ? "“Mewujudkan pemerataan pemanfaatan teknologi digital guna meningkatkan daya saing institusi dan pelaku usaha di Indonesia.”"
                  : "“Realizing equitable digital technology adoption to elevate the competitiveness of Indonesian institutions and businesses.”"}
              </p>
            </div>
          </div>

          {/* Right Interactive Accordion */}
          <div className="flex flex-col divide-y divide-hairline bg-background">
            {coverageItems.map((item, idx) => {
              const isOpen = openCoverage === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenCoverage(idx)}
                  className="flex flex-1 cursor-pointer flex-col justify-between bg-background p-5 text-left transition-colors hover:bg-card"
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <span className="text-lg font-medium tracking-[-0.02em] text-foreground">
                      {item.title}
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
                        transition={{ duration: 0.25 }}
                        className="mt-3 overflow-hidden text-sm leading-[1.5] text-foreground/70"
                      >
                        {item.desc}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: ENDPOINT-STYLE SERVICE EXPLORER (4x2 Pixel Matrix Cards) */}
      <section className="bg-background pt-24 lg:pt-40">
        <div className="px-4 sm:px-5">
          <h2 className="text-[2rem] font-medium leading-none tracking-[-0.04em] sm:text-5xl sm:leading-[92%] lg:text-[3.5rem]">
            <span className="reveal-line block text-foreground/90">
              {lang === "id" ? "Jelajahi seluruh" : "Explore all"}
            </span>
            <span className="reveal-line block text-foreground/50">
              {lang === "id" ? "layanan & karya kami" : "services & track record"}
            </span>
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px border-y border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((srv, idx) => (
            <Link prefetch={false}
              key={srv.slug}
              href={`/layanan/${srv.slug}/`}
              className="group relative flex min-h-[210px] sm:h-[260px] flex-col justify-between overflow-hidden bg-background p-[18px] transition-colors [--cell:#f4f4f5] [--scrim:#ffffff] hover:bg-[#f7f7f7] hover:[--cell:#e5ff5d] hover:[--scrim:#f7f7f7] dark:[--cell:#1f1f22] dark:[--scrim:#181818] dark:hover:bg-[#1d1d1d] dark:hover:[--cell:#e5ff5d] dark:hover:[--scrim:#1d1d1d]"
            >
              <EndpointPixelGrid seed={idx + 1} />
              <div className="relative z-10 flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[#181818] font-mono text-xs font-semibold text-brand dark:bg-[#292929]">
                  {srv.num}
                </span>
                <span className="text-lg font-medium leading-[1.3] tracking-[-0.02em] text-foreground">
                  {srv.shortTitle[lang]}
                </span>
              </div>
              <p className="relative z-10 line-clamp-2 text-xs leading-[1.45] text-foreground/70">
                {srv.tagline[lang]}
              </p>
              <span className="relative z-10 inline-flex items-center gap-2 text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground">
                <KineticText text={lang === "id" ? "Jelajahi" : "Explore"} />
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          ))}

          {/* 8th Grid Cell -> 27 Portfolio */}
          <Link prefetch={false}
            href="/portofolio/"
            className="group relative flex min-h-[210px] sm:h-[260px] flex-col justify-between overflow-hidden bg-background p-[18px] transition-colors [--cell:#f4f4f5] [--scrim:#ffffff] hover:bg-[#f7f7f7] hover:[--cell:#e5ff5d] hover:[--scrim:#f7f7f7] dark:[--cell:#1f1f22] dark:[--scrim:#181818] dark:hover:bg-[#1d1d1d] dark:hover:[--cell:#e5ff5d] dark:hover:[--scrim:#1d1d1d]"
          >
            <EndpointPixelGrid seed={9} />
            <div className="relative z-10 flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-brand font-mono text-xs font-bold text-brand-foreground">
                27
              </span>
              <span className="text-lg font-medium leading-[1.3] tracking-[-0.02em] text-foreground">
                {lang === "id" ? "Portofolio Pendiri" : "Founder Portfolio"}
              </span>
            </div>
            <p className="relative z-10 line-clamp-2 text-xs leading-[1.45] text-foreground/70">
              {lang === "id"
                ? "27 tautan proyek langsung di sektor EdTech, Enterprise, Bisnis, Filantropi & AI."
                : "27 live project links across EdTech, Enterprise, Business, Philanthropy & AI."}
            </p>
            <span className="relative z-10 inline-flex items-center gap-2 text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground">
              <KineticText text={lang === "id" ? "Buka Katalog" : "Open Catalog"} />
              <ArrowUpRight className="size-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* SECTION 12: MARQUEE HIGHLIGHTS + FINAL CTA */}
      <section className="bg-background pt-20">
        <MarqueeBanner items={marqueeItems} />

        <div className="px-5 py-20 text-center lg:py-28">
          <h2 className="mx-auto max-w-[720px] text-balance text-[2.25rem] font-medium leading-[0.98] tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.5rem]">
            {lang === "id"
              ? "Siap membangun sistem dan infrastruktur IT yang bekerja untuk institusi Anda?"
              : "Ready to build IT systems and infrastructure that truly work for your organization?"}
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-base leading-[1.5] text-foreground/70">
            {lang === "id"
              ? "Mulai dari sesi Consultation & Requirement Analysis gratis bersama tim pendiri DSKR."
              : "Start with a free Consultation & Requirement Analysis session with the DSKR founding team."}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link prefetch={false}
              href="/kontak/"
              className="group inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span className="size-1.5 rounded-full bg-brand" />
              <KineticText text={lang === "id" ? "Jadwalkan Konsultasi" : "Schedule Consultation"} />
            </Link>
            <Link prefetch={false}
              href="/portofolio/"
              className="inline-flex h-11 items-center rounded-md border border-hairline bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              {lang === "id" ? "Periksa 27 Karya Pendiri" : "Inspect 27 Projects"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
