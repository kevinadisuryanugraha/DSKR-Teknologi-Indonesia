"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ADVANTAGES,
  COMPANY_VALUES,
  DIGITAL_BENCHMARKS,
  FOUNDERS,
  PORTFOLIO_PROJECTS,
  SECURITY_METRICS,
  SERVICES,
  SITE_INFO,
  TARGET_MARKETS,
} from "@/data/site";
import { useApp } from "./Providers";
import { HeroCanvas, KineticText, SectionHeader } from "./CodexPrimitives";
import { SpatialCard3D } from "./Arch3D";
import { SmartSchoolSpotlight } from "./SmartSchoolSpotlight";
import {
  ParallaxHeroStage,
  ParallaxLayer,
  ParallaxSectionReveal,
} from "./ScrollParallax";

export function HomeTopSections() {
  const { lang } = useApp();
  const [selectedFounder, setSelectedFounder] = useState(0);
  const activeFounder = FOUNDERS[selectedFounder];

  const trustStats = [
    {
      num: `0${SERVICES.length}`,
      label: lang === "id" ? "Kategori Layanan" : "Service Categories",
      href: "#services",
    },
    {
      num: "33",
      label: lang === "id" ? "Proyek Pendiri · 27 Live" : "Track-Record · 27 Live",
      href: "#portfolio",
    },
    {
      num: `0${TARGET_MARKETS.length}`,
      label: lang === "id" ? "Sektor Fokus" : "Core Sectors",
      href: "#sectors",
    },
    {
      num: `0${FOUNDERS.length}`,
      label: lang === "id" ? "Pendiri Ahli" : "Specialist Founders",
      href: "#founders",
    },
  ];

  return (
    <>
      {/* SECTION 1: HERO & IMMEDIATE AUTHORITY */}
      <ParallaxHeroStage
        className="relative flex min-h-[560px] flex-col justify-between overflow-hidden pt-24 pb-8 text-center sm:min-h-[660px] md:min-h-[clamp(700px,86svh,920px)] md:pt-28"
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
        <div className="my-auto px-4 sm:px-6">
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

            {/* Announcement Pill */}
            <div className="reveal-body mt-5 flex justify-center">
              <a
                href="#benchmarks"
                className="group inline-flex min-h-[36px] max-w-full items-center gap-2 rounded-[4px] border border-hairline bg-[#f4f7fc] py-1.5 pl-1.5 pr-3 text-left text-[11px] font-medium uppercase leading-snug tracking-[-0.24px] text-foreground/85 transition-colors hover:bg-white sm:text-xs dark:bg-[#111d33] dark:hover:bg-[#172744]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-6 items-center justify-center rounded-[2px] bg-brand font-mono text-[10px] font-bold text-brand-foreground"
                >
                  07
                </span>
                <span>
                  {lang === "id"
                    ? "7 Kapabilitas Terpadu · Sistem, Infrastruktur, AI & Pendampingan"
                    : "7 Integrated Disciplines · Software, Infra, AI & Onboarding"}
                </span>
                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Dual Action Buttons */}
            <div className="reveal-body mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                prefetch={false}
                href="/kontak/"
                className="group inline-flex h-11 items-center gap-2.5 rounded-md bg-primary px-5 text-sm font-semibold tracking-[-0.02em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span className="size-1.5 rounded-full bg-brand" />
                <KineticText
                  text={lang === "id" ? "Konsultasikan Kebutuhan Sistem" : "Book Technical Consultation"}
                />
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#services"
                className="group inline-flex h-11 items-center gap-2 rounded-md border border-hairline bg-background px-5 text-sm font-medium tracking-[-0.02em] text-foreground transition-colors hover:bg-accent"
              >
                <KineticText text={lang === "id" ? "Tinjau 7 Kapabilitas Layanan" : "Inspect 7 Core Services"} />
                <ArrowUpRight className="size-4 text-foreground/60" />
              </a>
            </div>
          </div>
        </div>

        {/* Immediate Authority Trust Strip */}
        <div className="relative z-10 mx-auto mt-10 w-full max-w-[1040px] px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline lg:grid-cols-4">
            {trustStats.map((stat) => (
              <a
                key={stat.label}
                href={stat.href}
                className="flex items-center justify-between gap-3 bg-background/95 px-4 py-3.5 text-left backdrop-blur-sm transition-colors hover:bg-card"
              >
                <div className="min-w-0">
                  <p className="font-satoshi text-2xl font-medium tracking-[-0.04em] text-foreground sm:text-3xl">
                    {stat.num}
                  </p>
                  <p className="truncate font-mono text-[10px] uppercase tracking-wider text-foreground/60">
                    {stat.label}
                  </p>
                </div>
                <ArrowUpRight className="size-3.5 shrink-0 text-foreground/35" />
              </a>
            ))}
          </div>
        </div>
      </ParallaxHeroStage>

      {/* SECTION 2: PROBLEM & URGENCY (#benchmarks) */}
      <section id="benchmarks" className="bg-background pt-20 lg:pt-32">
        <SectionHeader
          line1={lang === "id" ? "Terkoneksi internet," : "Connected online,"}
          line2={lang === "id" ? "namun sistem masih berjalan manual" : "yet operations remain manual"}
          description={
            lang === "id"
              ? "Data rujukan APJII, IMDI, dan BRIN menunjukkan akar masalah di lapangan: investasi website atau aplikasi sering macet karena sistem terpisah, keamanan rapuh, dan operator tidak didampingi."
              : "Data from APJII, IMDI, and BRIN highlights why digital rollouts stall: disconnected tools, security blind spots, and unguided staff onboarding."
          }
        />

        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline md:grid-cols-3">
          {DIGITAL_BENCHMARKS.map((item) => (
            <div
              key={item.source}
              className="flex min-h-[250px] flex-col justify-between bg-background px-[18px] py-[20px]"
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

      {/* SECTION 3: INTRODUCTION, INSTITUTIONAL TRUST & FOUNDERS (#founders) */}
      <section id="founders" className="bg-background pt-24 lg:pt-36">
        <SectionHeader
          line1={lang === "id" ? "Satu mitra ahli," : "Four founders,"}
          line2={lang === "id" ? "akuntabel hulu ke hilir" : "one accountable partnership"}
          description={
            lang === "id"
              ? "DSKR Teknologi Indonesia menyatukan pengembangan sistem informasi, infrastruktur server dan jaringan, pengadaan perangkat keras, serta pelatihan staf dalam satu komando pelaksanaan."
              : "DSKR Teknologi Indonesia unites software engineering, server infrastructure, hardware procurement, and practical staff onboarding under one accountable team."
          }
        />

        {/* Institutional Vision & 3 Core Values */}
        <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12">
          <div className="bg-dash-grid flex flex-col justify-between bg-background p-6 lg:col-span-7 lg:p-8">
            <div>
              <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                {lang === "id" ? "TENTANG DSKR · VISI PERUSAHAAN" : "ABOUT DSKR · CORPORATE VISION"}
              </span>
              <blockquote className="mt-4 max-w-[600px] text-xl font-medium leading-[1.35] tracking-[-0.02em] text-foreground sm:text-2xl">
                {lang === "id"
                  ? "“Mewujudkan pemerataan pemanfaatan teknologi digital guna meningkatkan daya saing institusi dan pelaku usaha di Indonesia.”"
                  : "“Realizing equitable digital technology adoption to elevate the competitiveness of Indonesian institutions and businesses.”"}
              </blockquote>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
              <p className="text-xs text-foreground/65">
                {lang === "id"
                  ? "Tanpa perlu membagi proyek ke banyak vendor terpisah."
                  : "Zero vendor fragmentation across software, hardware, and networks."}
              </p>
              <Link
                prefetch={false}
                href="/tentang/"
                className="font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
              >
                {lang === "id" ? "Profil lengkap & misi →" : "Company profile & mission →"}
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-card p-6 lg:col-span-5 lg:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/50">
                {lang === "id" ? "3 Nilai Inti Operasional" : "3 Core Operating Values"}
              </p>
              <div className="mt-4 space-y-3">
                {COMPANY_VALUES.map((val) => (
                  <div
                    key={val.num}
                    className="rounded-lg border border-hairline bg-background p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground">{val.title[lang]}</span>
                      <span className="font-mono text-[11px] font-semibold text-foreground/45">
                        {val.num}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-[1.45] text-foreground/65">
                      {val.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Dark Navy 4-Founders Leadership Selector */}
        <div className="border-b border-hairline bg-[#08162E] text-white">
          <div className="grid gap-px bg-white/10 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {FOUNDERS.map((f, idx) => {
                const isSelected = selectedFounder === idx;
                return (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setSelectedFounder(idx)}
                    className={`flex min-w-0 cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5 ${
                      isSelected ? "bg-[#10264D]" : "bg-[#08162E] hover:bg-[#0E2042]"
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
                        <p className="truncate font-mono text-[11px] uppercase tracking-wider text-white/60">
                          {f.role}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`size-4 shrink-0 transition-opacity ${
                        isSelected ? "text-[#93C5FD] opacity-100" : "opacity-35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex min-w-0 flex-col justify-between bg-[#0B1C3A] p-5 sm:p-6 lg:col-span-7 lg:p-10">
              <div>
                <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                  {activeFounder.role}
                </span>
                <blockquote className="mt-6 max-w-[580px] text-xl font-medium leading-[1.35] tracking-[-0.02em] text-white sm:text-2xl">
                  “{activeFounder.bio[lang]}”
                </blockquote>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeFounder.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/20 px-2.5 py-1 font-mono text-[11px] text-white/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  prefetch={false}
                  href="/tentang/"
                  className="font-mono text-xs font-medium text-[#93C5FD] underline underline-offset-4 hover:text-white"
                >
                  {lang === "id" ? "Kenali tim pendiri & legalitas →" : "Meet founders & legalities →"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Advantages + 6th Delivery Anchor Card */}
        <div className="grid gap-px border-b border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.num}
              className="flex min-h-[210px] flex-col justify-between bg-background px-5 py-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-medium leading-[1.3] tracking-[-0.03em] text-foreground">
                  {adv.title[lang]}
                </h3>
                <span className="flex size-7 shrink-0 items-center justify-center rounded bg-[#012048] font-mono text-[11px] font-semibold text-white dark:bg-[#172744]">
                  {adv.num}
                </span>
              </div>
              <p className="mt-6 text-sm leading-[1.5] text-foreground/75">{adv.desc[lang]}</p>
            </div>
          ))}

          <a
            href="#workflow"
            className="group flex min-h-[210px] flex-col justify-between bg-card px-5 py-6 transition-colors hover:bg-accent"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium leading-[1.3] tracking-[-0.03em] text-foreground">
                {lang === "id"
                  ? "Alur Kerja 7 Tahap & Pendampingan Pasca-Rilis"
                  : "7-Stage Delivery & Post-Launch Support"}
              </h3>
              <span className="flex size-7 shrink-0 items-center justify-center rounded bg-brand font-mono text-[11px] font-bold text-brand-foreground">
                06
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between font-mono text-xs text-foreground">
              <span>
                {lang === "id" ? "Dari analisis hingga maintenance" : "Discovery through maintenance"}
              </span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </section>

      {/* SECTION 4: THREE CORE SECTORS (#sectors) */}
      <section id="sectors" className="bg-background pt-24 lg:pt-36">
        <SectionHeader
          line1={lang === "id" ? "Tiga sektor fokus" : "Three core sectors"}
          line2={lang === "id" ? "dengan solusi kontekstual" : "with contextual delivery"}
          description={
            lang === "id"
              ? "Setiap organisasi punya tantangan berbeda. DSKR menyesuaikan rancangan sistem, infrastruktur, dan pelatihan untuk tiga sektor dampak utama."
              : "Every sector operates differently. DSKR tailors software, infrastructure, and training for three high-impact industries."
          }
        />

        <ParallaxSectionReveal>
          <div className="mt-10 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-3">
            {TARGET_MARKETS.map((m, idx) => {
              const sectorImages = [
                "/images/showcase-school.webp",
                "/images/showcase-business.webp",
                "/images/showcase-philanthropy.webp",
              ];
              return (
                <ParallaxLayer key={m.tier.en} range={idx === 1 ? 14 : 8} className="h-full">
                  <SpatialCard3D maxTilt={4} className="h-full bg-background">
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
                </ParallaxLayer>
              );
            })}
          </div>
        </ParallaxSectionReveal>

        <SmartSchoolSpotlight className="border-b border-hairline bg-card/70 p-4 sm:p-6 lg:p-8" />
      </section>
    </>
  );
}
