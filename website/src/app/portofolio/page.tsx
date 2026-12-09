"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/site";
import { useApp } from "@/components/Providers";
import { HeroCanvas, ProofFrame } from "@/components/CodexPrimitives";
import { ParallaxHeroStage } from "@/components/ScrollParallax";
import { ExecutiveCTA } from "@/components/ExecutiveCTA";
import { PortfolioCard } from "@/components/PortfolioCard";

type FilterKey = "all" | PortfolioProject["category"];

const PROOF_HERO = {
  main: { id: "01", image: "/images/portfolio/01.webp" },
  thumbs: [
    { id: "03", image: "/images/portfolio/03.webp", label: { id: "HRIS & kepegawaian", en: "HRIS & staff admin" } },
    { id: "22", image: "/images/portfolio/22.webp", label: { id: "Portal donasi", en: "Donation portal" } },
    { id: "17", image: "/images/portfolio/17.webp", label: { id: "Situs bisnis", en: "Business site" } },
  ],
} as const;

export default function PortofolioPage() {
  const { lang } = useApp();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");

  const categories: { key: FilterKey; label: { id: string; en: string } }[] = [
    { key: "all", label: { id: "Semua (27)", en: "All (27)" } },
    { key: "edtech", label: { id: "Pendidikan", en: "EdTech" } },
    { key: "enterprise", label: { id: "Enterprise & Sistem", en: "Enterprise" } },
    { key: "business", label: { id: "Website Bisnis", en: "Business Web" } },
    { key: "philanthropy", label: { id: "Filantropi", en: "Philanthropy" } },
    { key: "emerging", label: { id: "AI & Web3", en: "AI & Emerging" } },
  ];

  const visible = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((p) => {
      const catOk = filter === "all" || p.category === filter;
      const q = query.trim().toLowerCase();
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.summary[lang].toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [filter, query, lang]);

  const featured = PORTFOLIO_PROJECTS.find((p) => p.id === PROOF_HERO.main.id);

  const trustStats = [
    { num: "27", label: lang === "id" ? "Situs live" : "Live sites" },
    { num: "33", label: lang === "id" ? "Proyek rekam jejak" : "Track-record projects" },
    { num: "05", label: lang === "id" ? "Klaster sektor" : "Sector clusters" },
    { num: "04", label: lang === "id" ? "Kontributor (dilabeli)" : "Contributors (labeled)" },
  ];

  return (
    <div>
      {/* HERO — bukti di layar pertama: 27 situs nyata, bukan kanvas */}
      <ParallaxHeroStage
        className="relative flex min-h-[600px] flex-col justify-center overflow-hidden pt-24 pb-10 sm:min-h-[680px] md:min-h-[clamp(640px,84svh,880px)]"
        background={
          <>
            <HeroCanvas />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_0%,rgba(255,255,255,.04)_40%,rgba(255,255,255,.35)_75%,#ffffff_100%)] dark:bg-[linear-gradient(to_bottom,rgba(11,19,34,0)_0%,rgba(11,19,34,.08)_40%,rgba(11,19,34,.55)_75%,#0b1322_100%)]"
            />
          </>
        }
      >
        <div className="px-4 sm:px-6">
          <div className="mx-auto grid max-w-[1180px] items-center gap-8 text-left sm:gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
            <div className="min-w-0">
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[4px] border border-hairline bg-background/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-foreground/75 backdrop-blur-sm sm:text-[11px]">
                <span className="text-foreground">
                  {lang === "id" ? "27 situs produksi" : "27 production sites"}
                </span>
                <span aria-hidden="true" className="text-foreground/65">
                  /
                </span>
                <span>{lang === "id" ? "Buka dan uji sendiri" : "Open and test them"}</span>
              </span>

              <h1 className="mt-6 text-balance text-[clamp(2.1rem,4vw,4.2rem)] font-medium leading-[0.95] tracking-[-0.04em] text-foreground/90">
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 0 }}>
                  {lang === "id" ? "Tidak ada mockup" : "No mockups"}
                </span>
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 1 }}>
                  {lang === "id" ? "di halaman ini." : "on this page."}
                </span>
              </h1>

              <p className="reveal-body mt-6 max-w-[540px] text-[16px] leading-[1.5] tracking-[-0.32px] text-foreground/80 sm:text-[17px]">
                {lang === "id"
                  ? "Setiap bingkai di bawah adalah tangkapan layar situs yang masih berjalan hari ini: portal sekolah, PPDB, CBT, HRIS, portal yayasan, sampai sistem operasional. Klik mana pun untuk membukanya langsung."
                  : "Every frame below is a screenshot of a site that is running today: school portals, admissions, CBT, HRIS, foundation platforms, down to operational systems. Click any of them to open the live site."}
              </p>

              <div className="reveal-body mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                <a
                  href="#katalog"
                  className="group inline-flex h-11 items-center gap-2.5 rounded-md bg-primary px-5 text-sm font-semibold tracking-[-0.02em] text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                  {lang === "id" ? "Telusuri 27 situs" : "Browse all 27 sites"}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
                <Link
                  prefetch={false}
                  href="/kontak/"
                  className="group inline-flex h-11 items-center gap-2 rounded-md border border-hairline bg-background px-5 text-sm font-medium tracking-[-0.02em] text-foreground transition-colors hover:bg-accent"
                >
                  {lang === "id" ? "Minta sistem serupa" : "Request a similar build"}
                </Link>
              </div>

              <p className="reveal-body mt-5 hidden flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] leading-relaxed text-foreground/70 sm:flex">
                <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-brand px-1.5 py-0.5 font-bold uppercase tracking-wider text-brand-foreground">
                  {lang === "id" ? "27 dari 33" : "27 of 33"}
                </span>
                <span>
                  {lang === "id"
                    ? "Angka jujur: 27 situs live, 6 sisanya infrastruktur internal."
                    : "Honest count: 27 live sites, the other 6 are internal infrastructure."}
                </span>
              </p>
            </div>

            <div className="reveal-body min-w-0">
              {featured ? (
                <ProofFrame
                  src={featured.image}
                  alt={`${featured.name} — ${featured.domain}`}
                  url={featured.domain}
                  status={lang === "id" ? "AKTIF" : "LIVE"}
                  caption={
                    lang === "id"
                      ? `${featured.name} · ${featured.summary.id}`
                      : `${featured.name} · ${featured.summary.en}`
                  }
                  priority
                  aspect="16 / 10"
                />
              ) : null}

              <div className="hero-thumbs mt-2.5 grid grid-cols-3 gap-2.5">
                {PROOF_HERO.thumbs.map((thumb) => (
                  <div
                    key={thumb.id}
                    className="overflow-hidden rounded-lg border border-hairline bg-background"
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.label[lang]}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <p className="truncate border-t border-hairline px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/70">
                      {thumb.label[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ParallaxHeroStage>

      {/* Stat strip — konteks angka, bukan dekorasi */}
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline lg:grid-cols-4">
          {trustStats.map((stat) => (
            <div key={stat.label} className="bg-background px-4 py-3.5 text-left">
              <p className="font-satoshi text-2xl font-medium tracking-[-0.04em] text-foreground sm:text-3xl">
                {stat.num}
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Batas klaim transparan */}
      <div className="mx-auto mt-4 w-full max-w-[1040px] px-4 sm:px-6">
        <div className="rounded-lg border border-hairline bg-card px-4 py-3 text-xs leading-[1.55] text-foreground/75">
          <strong className="font-mono uppercase text-foreground">
            {lang === "id" ? "Batas Klaim Transparan:" : "Attribution Note:"}
          </strong>{" "}
          {lang === "id"
            ? "Katalog ini menampilkan 27 tautan situs web live dari total 33 proyek rekam jejak profesional & kontribusi para pendiri (termasuk implementasi infrastruktur/server internal seperti Zamzami Server) — bukan klaim kontrak resmi badan usaha PT DSKR. Proyek kolaborasi/kontributor ditandai secara eksplisit."
            : "This catalog highlights 27 live web portals out of 33 founder track-record projects (including internal infrastructure builds like Zamzami Server) rather than formal PT DSKR corporate contracts. Collaborative roles are labeled explicitly."}
        </div>
      </div>

      {/* Filter + Search Bar */}
      <h2 className="mx-auto mt-10 w-full max-w-[1040px] px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/70 sm:px-6">
        {lang === "id" ? "Katalog · 27 situs live" : "Catalog · 27 live sites"}
      </h2>
      <div
        id="katalog"
        className="mt-3 flex scroll-mt-24 flex-col gap-3 border-y border-hairline bg-card/50 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"
      >
        <div role="group" aria-label={lang === "id" ? "Filter kategori proyek" : "Project category filter"} className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              aria-pressed={filter === cat.key}
              aria-controls="katalog-grid"
              onClick={() => setFilter(cat.key)}
              className={`rounded px-3 py-1.5 font-mono text-xs transition-colors ${
                filter === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "border border-hairline bg-background text-foreground/70 hover:text-foreground"
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        <label className="relative flex items-center">
          <span className="sr-only">{lang === "id" ? "Cari proyek atau domain" : "Search project or domain"}</span>
          <Search className="pointer-events-none absolute left-3 size-3.5 text-foreground/65" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "id" ? "Cari proyek atau domain..." : "Search project or domain..."}
            className="h-9 w-full rounded-md border border-hairline bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-foreground/65 focus:outline-none focus:ring-2 focus:ring-ring lg:w-[260px]"
          />
        </label>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {lang === "id"
          ? `${visible.length} proyek ditampilkan dari ${PORTFOLIO_PROJECTS.length}.`
          : `${visible.length} of ${PORTFOLIO_PROJECTS.length} projects shown.`}
      </p>

      {/* 27-Project Visual Screenshot Grid */}
      <div
        id="katalog-grid"
        className="grid grid-cols-1 gap-4 border-b border-hairline bg-card/30 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 lg:grid-cols-3 lg:p-8"
      >
        {visible.map((proj) => (
          <PortfolioCard key={proj.id} project={proj} lang={lang} />
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border-b border-hairline px-6 py-16 text-center text-sm text-foreground/65">
          {lang === "id"
            ? "Tidak ada proyek yang cocok dengan filter pencarian."
            : "No projects match your current filter."}
        </div>
      ) : null}

      <ExecutiveCTA context="portfolio" />
    </div>
  );
}
