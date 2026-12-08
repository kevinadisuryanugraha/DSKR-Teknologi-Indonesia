"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/site";
import { useApp } from "@/components/Providers";
import { ArchStack3D, BklitTelemetryHUD } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";
import { ExecutiveCTA } from "@/components/ExecutiveCTA";
import { PortfolioCard } from "@/components/PortfolioCard";

type FilterKey = "all" | PortfolioProject["category"];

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

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 pb-8 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          {lang === "id" ? "REKAM JEJAK PRODUKSI · 27 KARYA" : "PRODUCTION TRACK RECORD · 27 WORKS"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "27 situs & sistem produksi. Buka dan uji langsung."
            : "27 live web platforms and systems. Open and inspect every one."}
        </h1>
        <p className="mt-4 max-w-[660px] text-base leading-[1.55] text-foreground/75">
          {lang === "id"
            ? "Kumpulan implementasi web, portal pendidikan, aplikasi manajemen operasional, AI, dan infrastruktur dari pengalaman profesional para pendiri DSKR."
            : "Curated web platforms, institutional portals, enterprise management apps, and emerging-tech builds from DSKR founders' professional track record."}
        </p>

        {/* Honest Claim Boundary Notice */}
        <div className="mt-6 rounded-lg border border-hairline bg-card px-4 py-3 text-xs leading-[1.5] text-foreground/75">
          <strong className="font-mono uppercase text-foreground">
            {lang === "id" ? "Batas Klaim Transparan:" : "Attribution Note:"}
          </strong>{" "}
          {lang === "id"
            ? "Katalog ini menampilkan 27 tautan situs web live dari total 33 proyek rekam jejak profesional & kontribusi para pendiri (termasuk implementasi infrastruktur/server internal seperti Zamzami Server) — bukan klaim kontrak resmi badan usaha PT DSKR. Proyek kolaborasi/kontributor ditandai secara eksplisit."
            : "This catalog highlights 27 live web portals out of 33 founder track-record projects (including internal infrastructure builds like Zamzami Server) rather than formal PT DSKR corporate contracts. Collaborative roles are labeled explicitly."}
        </div>

        <ParallaxSectionReveal className="mt-6 space-y-4">
          <ParallaxLayer range={10}>
            <BklitTelemetryHUD
              title="DSKR // FOUNDER TRACK RECORD MATRIX"
              metrics={[
                { label: lang === "id" ? "Situs Live / Total" : "Live / Total", value: "27 / 33", delta: "VERIFIED" },
                { label: lang === "id" ? "Klaster Sektor" : "Clusters", value: "05", delta: "ACTIVE" },
                { label: lang === "id" ? "Kontributor" : "Contributor", value: "04", delta: "LABELED" },
              ]}
            />
          </ParallaxLayer>
          <ParallaxLayer range={14}>
            <ArchStack3D context="portfolio" />
          </ParallaxLayer>
        </ParallaxSectionReveal>
      </div>

      {/* Filter + Search Bar */}
      <div className="flex flex-col gap-3 border-y border-hairline bg-card/50 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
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
          <Search className="pointer-events-none absolute left-3 size-3.5 text-foreground/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "id" ? "Cari proyek atau domain..." : "Search project or domain..."}
            className="h-9 w-full rounded-md border border-hairline bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-foreground/45 focus:outline-none focus:ring-2 focus:ring-ring lg:w-[260px]"
          />
        </label>
      </div>

      {/* 27-Project Visual Screenshot Grid */}
      <div className="grid grid-cols-1 gap-4 border-b border-hairline bg-card/30 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6 lg:grid-cols-3 lg:p-8">
        {visible.map((proj) => (
          <PortfolioCard key={proj.id} project={proj} lang={lang} />
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border-b border-hairline px-6 py-16 text-center text-sm text-foreground/60">
          {lang === "id"
            ? "Tidak ada proyek yang cocok dengan filter pencarian."
            : "No projects match your current filter."}
        </div>
      ) : null}

      <ExecutiveCTA context="portfolio" />
    </div>
  );
}
