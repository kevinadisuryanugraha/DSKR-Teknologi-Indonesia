"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/site";
import { useApp } from "@/components/Providers";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";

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
          {lang === "id" ? "09 · PORTOFOLIO PENDIRI" : "09 · FOUNDER PORTFOLIO"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "27 karya langsung. Semua bisa Anda periksa."
            : "27 live projects. Click through every one."}
        </h1>
        <p className="mt-4 max-w-[660px] text-base leading-[1.55] text-foreground/75">
          {lang === "id"
            ? "Kumpulan proyek pengembangan sistem informasi, website, kecerdasan buatan, dan infrastruktur digital dari rekam jejak profesional para pendiri DSKR."
            : "Curated web platforms, institutional systems, and emerging-tech builds from the professional track record of DSKR's founders."}
        </p>

        {/* Honest Claim Boundary Notice */}
        <div className="mt-6 rounded-lg border border-hairline bg-card px-4 py-3 text-xs leading-[1.5] text-foreground/75">
          <strong className="font-mono uppercase text-foreground">
            {lang === "id" ? "Batas Klaim Transparan:" : "Attribution Note:"}
          </strong>{" "}
          {lang === "id"
            ? "Portofolio berikut merupakan pengalaman profesional maupun kontribusi para pendiri (bukan klaim proyek resmi badan usaha DSKR). Proyek dengan peran kolaborasi/kontributor ditandai secara eksplisit."
            : "These links represent the founders' individual professional experience and contributions rather than formal DSKR corporate contracts. Collaborative contributions are labeled explicitly."}
        </div>

        <ParallaxSectionReveal className="mt-6 space-y-4">
          <ParallaxLayer range={10}>
            <BklitTelemetryHUD
              title="DSKR // FOUNDER TRACK RECORD MATRIX"
              metrics={[
                { label: lang === "id" ? "Total Tautan" : "Live Links", value: "27", delta: "VERIFIED" },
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

      {/* 27-Project Hairline 3D Grid */}
      <div className="grid grid-cols-1 gap-px border-b border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((proj) => (
          <SpatialCard3D key={proj.id} maxTilt={5} className="h-full bg-background">
            <motion.a
              layout
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[210px] flex-col justify-between bg-background p-6 transition-colors hover:bg-card"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground/45">
                      #{proj.id}
                    </span>
                    <span className="rounded border border-hairline bg-card px-2 py-0.5 font-mono text-[10px] uppercase text-foreground/65">
                      {proj.categoryLabel[lang]}
                    </span>
                    {proj.contributor ? (
                      <span className="rounded bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                        {lang === "id" ? "Kontributor" : "Contributor"}
                      </span>
                    ) : null}
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </div>

                <h2 className="mt-4 text-lg font-medium tracking-[-0.02em] text-foreground">
                  {proj.name}
                </h2>
                <p className="mt-1.5 text-sm leading-[1.45] text-foreground/70">
                  {proj.summary[lang]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3 font-mono text-xs text-foreground/50">
                <span className="truncate">{proj.domain}</span>
                <span className="shrink-0 text-foreground group-hover:underline">
                  {lang === "id" ? "Kunjungi" : "Visit"}
                </span>
              </div>
            </motion.a>
          </SpatialCard3D>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="border-b border-hairline px-6 py-16 text-center text-sm text-foreground/60">
          {lang === "id"
            ? "Tidak ada proyek yang cocok dengan filter pencarian."
            : "No projects match your current filter."}
        </div>
      ) : null}

      <div className="px-6 pt-12 text-center">
        <Link prefetch={false}
          href="/kontak/"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          <span className="size-1.5 rounded-full bg-brand" />
          {lang === "id" ? "Diskusikan Kebutuhan Proyek Anda" : "Discuss Your Project"}
        </Link>
      </div>
    </div>
  );
}
