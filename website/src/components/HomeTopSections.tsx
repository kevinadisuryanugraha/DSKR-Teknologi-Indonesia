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
  TARGET_MARKETS,
} from "@/data/site";
import { useApp } from "./Providers";
import { HeroCanvas, KineticText, ProofFrame, SectionHeader } from "./CodexPrimitives";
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
        className="relative flex min-h-[580px] flex-col justify-between overflow-hidden pt-24 pb-6 sm:min-h-[680px] md:min-h-[clamp(640px,84svh,900px)] md:pt-24"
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
          <div className="mx-auto grid max-w-[1180px] items-center gap-8 text-left sm:gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
            <div className="min-w-0">
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[4px] border border-hairline bg-background/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-foreground/75 backdrop-blur-sm sm:text-[11px]">
                <span className="text-foreground">
                  {lang === "id" ? "Satu mitra · 7 kapabilitas" : "One partner · 7 disciplines"}
                </span>
                <span aria-hidden="true" className="text-foreground/65">
                  /
                </span>
                <span>
                  {lang === "id" ? "Sekolah · Yayasan · Perusahaan" : "Schools · Foundations · Companies"}
                </span>
              </span>

              <h1 className="mt-6 text-balance text-[clamp(2.15rem,4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.04em] text-foreground/90">
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 0 }}>
                  {lang === "id" ? "27 sistem yang kami bangun" : "27 systems we built"}
                </span>
                <span className="reveal-glare block" style={{ ["--reveal-i" as string]: 1 }}>
                  {lang === "id" ? "buka sendiri, uji sendiri." : "open them. test them."}
                </span>
              </h1>

              <p className="reveal-body mt-6 max-w-[540px] text-[16px] leading-[1.5] tracking-[-0.32px] text-foreground/80 sm:text-[17px]">
                {lang === "id"
                  ? "Portal sekolah, PPDB, CBT, HRIS, dan portal yayasan — semuanya masih aktif hari ini. Kami rancang sistemnya, pasang infrastrukturnya, lalu latih staf Anda sampai bisa jalan sendiri."
                  : "School portals, admissions, CBT, HRIS, and foundation platforms — all still live today. We build the system, run the infrastructure, and train your staff until it runs without us."}
              </p>

              <div className="reveal-body mt-7 flex flex-wrap items-center gap-3">
                <Link
                  prefetch={false}
                  href="/kontak/"
                  className="group inline-flex h-11 items-center gap-2.5 rounded-md bg-primary px-5 text-sm font-semibold tracking-[-0.02em] text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                  <KineticText
                    text={lang === "id" ? "Konsultasikan Kebutuhan Sistem" : "Book Technical Consultation"}
                  />
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  prefetch={false}
                  href="/portofolio/"
                  className="group inline-flex h-11 items-center gap-2 rounded-md border border-hairline bg-background px-5 text-sm font-medium tracking-[-0.02em] text-foreground transition-colors hover:bg-accent"
                >
                  <KineticText
                    text={lang === "id" ? "Buka 27 sistem live" : "Open all 27 live systems"}
                  />
                  <ArrowUpRight className="size-4 text-foreground/70" />
                </Link>
              </div>

              <p className="reveal-body mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] leading-relaxed text-foreground/70">
                <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-brand px-1.5 py-0.5 font-bold uppercase tracking-wider text-brand-foreground">
                  {lang === "id" ? "Tanpa testimoni karangan" : "No borrowed proof"}
                </span>
                <span>
                  {lang === "id"
                    ? "Setiap URL di bawah bisa Anda buka sendiri, sekarang."
                    : "Every URL below opens right now, by you, no sales call."}
                </span>
              </p>
            </div>

            <div className="reveal-body min-w-0">
              <ProofFrame
                src="/images/showcase-edtech.webp"
                alt="Portal sekolah KLASSA Edutech — antarmuka produksi"
                url="klassa-edutech.com"
                status={lang === "id" ? "AKTIF" : "LIVE"}
                caption={
                  lang === "id"
                    ? "Portal sekolah di produksi — dipakai guru dan siswa, bukan mockup."
                    : "A school portal in production — used by teachers and students, not a mockup."
                }
                priority
                aspect="16 / 10"
              />

              <div className="hero-thumbs mt-2.5 grid grid-cols-3 gap-2.5">
                {[
                  {
                    src: "/images/showcase-school.webp",
                    label: lang === "id" ? "Portal sekolah" : "School portal",
                  },
                  {
                    src: "/images/showcase-ai.webp",
                    label: lang === "id" ? "AI & telemetri" : "AI telemetry",
                  },
                  {
                    src: "/images/showcase-business.webp",
                    label: lang === "id" ? "Portal bisnis" : "Business portal",
                  },
                ].map((thumb) => (
                  <div
                    key={thumb.src}
                    className="overflow-hidden rounded-lg border border-hairline bg-background"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.label}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <p className="truncate border-t border-hairline px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/70">
                      {thumb.label}
                    </p>
                  </div>
                ))}
              </div>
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
                  <p className="truncate font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                    {stat.label}
                  </p>
                </div>
                <ArrowUpRight className="size-3.5 shrink-0 text-foreground/65" />
              </a>
            ))}
          </div>
        </div>
      </ParallaxHeroStage>

      {/* SECTION 2: THREE CORE SECTORS (#sectors) — visual masuk layar kedua */}
      <section id="sectors" className="bg-background pt-20 lg:pt-28">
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
          <div className="mt-8 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-3">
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
                        <p className="mt-2 text-sm leading-[1.5] text-foreground/75">{m.desc[lang]}</p>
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

      {/* SECTION 3: MARKET CONTEXT (#benchmarks) */}
      <section id="benchmarks" className="bg-background pt-16 lg:pt-20">
        <div className="px-4 sm:px-5">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="max-w-[620px]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/70">
                {lang === "id" ? "Konteks pasar · data publik" : "Market context · public data"}
              </p>
              <h2 className="mt-2 text-[clamp(1.45rem,2.3vw,2rem)] font-medium leading-[1.15] tracking-[-0.03em] text-foreground">
                {lang === "id"
                  ? "Institusi sudah online. Pekerjaan hariannya belum."
                  : "Institutions are online. Their daily work is not."}
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
              APJII 2026 · IMDI 2025 · BRIN 2024
            </p>
          </div>

          <p className="mt-3 max-w-[720px] text-sm leading-[1.6] text-foreground/80">
            {lang === "id"
              ? "Alasan terbesar platform digital tidak dipakai bukan jaringan, melainkan orangnya: tidak tertarik, atau tidak tahu cara memakainya. Karena itu sistem, infrastruktur, perangkat, dan pelatihan kami kirim sebagai satu rangkaian."
              : "The biggest reason digital platforms go unused is not connectivity but people: uninterested, or unsure how to use them. That is why systems, infrastructure, hardware, and training ship as one sequence."}
          </p>
        </div>

        <div className="mt-7 grid gap-px border-y border-hairline bg-hairline md:grid-cols-3">
          {DIGITAL_BENCHMARKS.map((item) => {
            const visual = item.visual;
            return (
            <article
              key={item.source}
              className="flex min-w-0 flex-col justify-between bg-background px-4 py-5 sm:px-5"
            >
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground/70">
                    {item.source}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-satoshi tabular-nums text-foreground">
                  <span className="text-[clamp(1.75rem,2.4vw,2.375rem)] font-medium leading-[1] tracking-[-0.04em]">
                    {item.value}
                  </span>
                  <span className="text-[13px] font-medium leading-snug text-foreground/70">
                    {item.unit[lang]}
                  </span>
                </p>

                <p className="mt-2.5 text-sm font-medium leading-snug text-foreground">
                  {item.label[lang]}
                </p>
                <p className="mt-1.5 text-xs leading-[1.55] text-foreground/75">
                  {item.detail[lang]}
                </p>

                {item.secondary ? (
                  <div className="mt-3 flex items-baseline gap-2 border-t border-hairline pt-2.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                      {item.secondary.value}
                    </span>
                    <span className="text-xs leading-[1.45] text-foreground/75">
                      {item.secondary.label[lang]}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="mt-5">
                {visual.kind === "percent" ? (
                  <>
                    <div
                      className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
                      aria-hidden="true"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${visual.percent}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ type: "spring", stiffness: 90, damping: 20 }}
                        className="h-full rounded-full bg-foreground"
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                      {lang === "id"
                        ? "Skala 0–100% · porsi dari total"
                        : "Scale 0–100% · share of total"}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex gap-1">
                      {Array.from({ length: visual.scale }).map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ delay: i * 0.06, duration: 0.25 }}
                          className={`h-1.5 flex-1 rounded-full ${
                            i < visual.level ? "bg-foreground" : "bg-secondary"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                      <span>{visual.band[lang]}</span>
                      <span>{lang === "id" ? `Skala 1–${visual.scale}` : `Scale 1–${visual.scale}`}</span>
                    </div>
                  </>
                )}
              </div>
            </article>
            );
          })}
        </div>

        <div className="border-b border-hairline bg-card">
          <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              {SECURITY_METRICS.map((sec) => (
                <span
                  key={sec.value}
                  className="inline-flex items-baseline gap-1.5 text-xs text-foreground/80"
                >
                  <span className="font-mono font-semibold tabular-nums text-foreground">
                    {sec.value}
                  </span>
                  {sec.label[lang]}
                </span>
              ))}
            </div>
            <p className="font-mono text-[10px] uppercase leading-[1.6] tracking-wider text-foreground/65">
              {lang === "id"
                ? "IMDI 2025 · alasan lain yang disebut responden"
                : "IMDI 2025 · other barriers respondents reported"}
            </p>
          </div>
        </div>

        <p className="px-4 pt-3 text-[11px] leading-[1.55] text-foreground/65 sm:px-5">
          {lang === "id"
            ? "Angka di atas konteks pasar dari publikasi resmi, bukan hasil kerja DSKR. Setiap nilai menyebut periode, penyebut, dan skala aslinya."
            : "These figures are market context from official publications, not DSKR's own results. Each value states its period, denominator, and original scale."}
        </p>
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
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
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
                      <span className="font-mono text-[11px] font-semibold text-foreground/65">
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

    </>
  );
}
