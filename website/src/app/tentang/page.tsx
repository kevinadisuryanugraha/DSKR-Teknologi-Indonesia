"use client";

import React from "react";
import { Printer } from "lucide-react";
import {
  ADVANTAGES,
  COMPANY_VALUES,
  FOUNDERS,
  LEGAL_INFO,
  SERVICES,
  SITE_INFO,
  TARGET_MARKETS,
  WORKFLOW_STEPS,
} from "@/data/site";
import { useApp } from "@/components/Providers";
import { SectionHeader } from "@/components/CodexPrimitives";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";
import { ExecutiveCTA } from "@/components/ExecutiveCTA";

export default function TentangPage() {
  const { lang } = useApp();

  const missions =
    lang === "id"
      ? [
          "Menyediakan produk dan jasa teknologi informasi yang terintegrasi untuk institusi dan pelaku usaha.",
          "Mendorong percepatan digitalisasi sektor pendidikan, UMKM, dan lembaga filantropi.",
          "Mengembangkan solusi teknologi yang meningkatkan produktivitas, efisiensi operasional, dan daya saing.",
          "Menyediakan dukungan teknis berkelanjutan untuk menjaga keberlangsungan pemanfaatan sistem.",
        ]
      : [
          "Provide integrated IT products and services aligned with each client's specific needs.",
          "Accelerate practical digitalization across educational institutions, MSMEs, and philanthropic organizations.",
          "Engineer technology solutions that measurably elevate productivity, operational efficiency, and competitiveness.",
          "Deliver continuous technical support to sustain long-term technology adoption.",
        ];

  return (
    <div className="pt-28 pb-16 print:pt-0 print:pb-0">
      <div className="px-4 pb-10 sm:px-6 lg:px-8 print:hidden">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          {lang === "id" ? "PROFIL & TATA KELOLA" : "PROFILE & GOVERNANCE"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "Empat disiplin pendiri, satu standar akuntabilitas."
            : "Four founding disciplines, one standard of accountability."}
        </h1>
        <p className="mt-5 max-w-[680px] text-base leading-[1.55] text-foreground/75">
          {SITE_INFO.brand}{" "}
          {lang === "id"
            ? "dibangun sebagai mitra IT terpadu untuk menjembatani kesenjangan teknologi di sekolah, pesantren, UMKM berkembang, serta lembaga filantropi tanpa pembengkakan koordinasi banyak vendor."
            : "unites strategy, software engineering, server infrastructure, and field onboarding to close technology execution gaps across schools, MSMEs, and philanthropic organizations."}
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Printer className="size-4" />
            <span>
              {lang === "id"
                ? "Cetak / Simpan Profil Perusahaan (PDF A4)"
                : "Print / Save Company Profile (PDF A4)"}
            </span>
          </button>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12 print:hidden">
        <SpatialCard3D maxTilt={4} className="h-full lg:col-span-5">
          <div className="h-full bg-[#012048] p-6 text-white lg:p-8">
            <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
              {lang === "id" ? "VISI PERUSAHAAN" : "VISION"}
            </span>
            <p className="mt-5 text-2xl font-medium leading-[1.3] tracking-[-0.03em]">
              {lang === "id"
                ? "Mewujudkan pemerataan pemanfaatan teknologi digital guna meningkatkan daya saing institusi dan pelaku usaha di Indonesia."
                : "Realizing equitable digital technology adoption to elevate the competitiveness of Indonesian institutions and enterprises."}
            </p>
          </div>
        </SpatialCard3D>

        <div className="min-w-0 bg-background p-6 lg:col-span-7 lg:p-8">
          <span className="font-mono text-xs uppercase tracking-wider text-foreground/65">
            {lang === "id" ? "MISI PERUSAHAAN" : "MISSION"}
          </span>
          <ul className="mt-4 divide-y divide-hairline">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0">
                <span className="font-mono text-xs font-semibold text-foreground/65">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-[1.5] text-foreground/85">{m}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Corporate Legal Identity & Registrations */}
      <div className="border-b border-hairline bg-card/60 px-4 py-8 sm:px-6 lg:px-8 print:hidden">
        <div className="flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/65">
              {lang === "id" ? "LEGALITAS BADAN HUKUM RESMI" : "OFFICIAL LEGAL ENTITY"}
            </span>
            <h2 className="mt-1 text-xl font-medium tracking-[-0.02em] text-foreground">
              {LEGAL_INFO.entityName}
            </h2>
          </div>
          <span className="font-mono text-xs text-foreground/65">
            {LEGAL_INFO.entityType[lang]}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: lang === "id" ? "SK KEMENKUMHAM RI" : "MINISTRY DECREE (SK AHU)", value: LEGAL_INFO.skNumber },
            { label: "NOMOR INDUK BERUSAHA (NIB)", value: LEGAL_INFO.nib },
            { label: "NPWP BADAN", value: LEGAL_INFO.npwp },
            { label: lang === "id" ? "KEDUDUKAN & ALAMAT" : "REGISTERED OFFICE", value: SITE_INFO.contact.address[lang] },
          ].map((item) => (
            <div key={item.label} className="bg-background p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs font-medium leading-[1.45] text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-foreground/65">{LEGAL_INFO.scopeSummary[lang]}</p>
      </div>

      {/* 3D Organizational & Capability Architecture + Parallax */}
      <ParallaxSectionReveal className="space-y-4 px-4 pt-12 sm:px-6 lg:px-8 print:hidden">
        <ParallaxLayer range={10}>
          <BklitTelemetryHUD
            title="DSKR // ORGANIZATIONAL ARCHITECTURE"
            metrics={[
              { label: lang === "id" ? "Pendiri Aktif" : "Founders", value: "04", delta: "PARTNERS" },
              { label: lang === "id" ? "Nilai Inti" : "Core Values", value: "03", delta: "CULTURE" },
              { label: lang === "id" ? "Keunggulan" : "Strengths", value: "05", delta: "DELIVERY" },
            ]}
          />
        </ParallaxLayer>
        <ParallaxLayer range={14}>
          <ArchStack3D context="about" />
        </ParallaxLayer>
      </ParallaxSectionReveal>

      {/* Company Values */}
      <section className="pt-20 print:hidden">
        <SectionHeader
          line1={lang === "id" ? "Nilai perusahaan" : "Core values"}
          line2={lang === "id" ? "yang kami pegang" : "guiding our craft"}
        />
        <div className="mt-8 grid gap-px border-y border-hairline bg-hairline md:grid-cols-3">
          {COMPANY_VALUES.map((val) => (
            <div key={val.num} className="bg-background p-6">
              <span className="font-mono text-xs text-foreground/65">{val.num}</span>
              <h2 className="mt-3 text-xl font-medium tracking-[-0.02em] text-foreground">
                {val.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.5] text-foreground/70">{val.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Founders */}
      <section className="pt-20 print:hidden">
        <SectionHeader
          line1={lang === "id" ? "Empat pendiri" : "Four founding partners"}
          line2={lang === "id" ? "kolaborasi lintas keahlian" : "complementary expertise"}
        />
        <div className="mt-8 grid gap-px border-y border-hairline bg-hairline md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <SpatialCard3D key={f.name} maxTilt={4} className="h-full bg-background">
              <div className="flex h-full flex-col justify-between bg-background p-6 lg:p-8">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded bg-brand font-mono text-xs font-bold text-brand-foreground">
                      {f.initials}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-lg font-medium text-foreground">{f.name}</h2>
                      <p className="font-mono text-xs uppercase tracking-wider text-foreground/65">
                        {f.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-[1.55] text-foreground/75">{f.bio[lang]}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                  {f.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-hairline bg-card px-2.5 py-0.5 font-mono text-[11px] text-foreground/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SpatialCard3D>
          ))}
        </div>
      </section>

      {/* 5 Competitive Advantages & Target Markets */}
      <section className="pt-20 print:hidden">
        <SectionHeader
          line1={lang === "id" ? "Keunggulan & pasar" : "Strengths & focus"}
          line2={lang === "id" ? "yang kami layani" : "markets we serve"}
        />
        <div className="mt-8 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-5">
          {ADVANTAGES.map((a) => (
            <div key={a.num} className="bg-background p-5">
              <span className="font-mono text-xs text-foreground/65">{a.num}</span>
              <h3 className="mt-2 text-base font-medium text-foreground">{a.title[lang]}</h3>
              <p className="mt-2 text-xs leading-[1.45] text-foreground/70">{a.desc[lang]}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-px border-b border-hairline bg-hairline md:grid-cols-3">
          {TARGET_MARKETS.map((m) => (
            <div key={m.tier.en} className="bg-card p-5">
              <span className="font-mono text-[10px] uppercase text-foreground/65">
                {m.tier[lang]}
              </span>
              <h3 className="mt-1.5 text-base font-medium text-foreground">{m.title[lang]}</h3>
              <p className="mt-1.5 text-xs leading-[1.45] text-foreground/70">{m.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="print:hidden">
        <ExecutiveCTA context="about" />
      </div>

      {/* Print-Only Formal A4 Executive Company Profile Summary */}
      <div className="hidden space-y-4 pt-2 text-[#012048] print:block">
        <div className="flex items-start justify-between border-b-2 border-[#012048] pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#526174]">
              COMPANY PROFILE OVERVIEW
            </p>
            <h2 className="mt-0.5 text-2xl font-semibold tracking-tight">{SITE_INFO.brand}</h2>
            <p className="text-xs text-[#26313f]">{SITE_INFO.tagline[lang]}</p>
          </div>
          <div className="text-right font-mono text-[10px] text-[#26313f]">
            <p>{SITE_INFO.contact.email}</p>
            <p>{SITE_INFO.contact.whatsappDisplay}</p>
            <p>{SITE_INFO.contact.address[lang]}</p>
          </div>
        </div>

        <div className="border border-[#012048]/25 bg-[#f4f7fc] p-2.5 text-[11px] text-[#111a2b]">
          <strong>{LEGAL_INFO.entityName}</strong> ({LEGAL_INFO.entityType[lang]}) · SK Kemenkumham{" "}
          {LEGAL_INFO.skNumber} · NIB {LEGAL_INFO.nib} · NPWP {LEGAL_INFO.npwp}
        </div>

        <div className="grid grid-cols-2 gap-4 border border-[#dcdcdc] p-3.5 text-xs">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase text-[#555555]">
              {lang === "id" ? "Visi Perusahaan" : "Corporate Vision"}
            </p>
            <p className="mt-1 leading-relaxed text-[#222222]">
              {lang === "id"
                ? "Mewujudkan pemerataan pemanfaatan teknologi digital guna meningkatkan daya saing institusi dan pelaku usaha di Indonesia."
                : "Realizing equitable digital technology adoption to elevate the competitiveness of Indonesian institutions and enterprises."}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase text-[#555555]">
              {lang === "id" ? "Misi Utama" : "Core Missions"}
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#222222]">
              {missions.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555555]">
            {lang === "id" ? "7 Kategori Layanan Terintegrasi" : "7 Integrated IT Disciplines"}
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 text-xs">
            {SERVICES.map((srv) => (
              <div key={srv.slug} className="border border-[#e4e4e4] p-2.5">
                <p className="font-semibold">
                  {srv.num}. {srv.title[lang]}
                </p>
                <p className="mt-0.5 text-[11px] text-[#444444]">{srv.tagline[lang]}</p>
              </div>
            ))}
            <div className="border border-[#111111] bg-[#f7f7f7] p-2.5">
              <p className="font-semibold">
                {lang === "id" ? "Sektor & Jaminan Utama" : "Core Sectors & Guarantee"}
              </p>
              <p className="mt-0.5 text-[11px] text-[#444444]">
                {lang === "id"
                  ? "Pendidikan, UMKM & Filantropi · Dokumentasi SOP & Kepemilikan Kredensial Milik Klien."
                  : "Education, MSMEs & Philanthropy · Complete SOP Handover & Client Credential Ownership."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555555]">
              {lang === "id" ? "4 Pendiri Spesialis" : "4 Founding Partners"}
            </p>
            <ul className="mt-1.5 space-y-1.5 border border-[#e4e4e4] p-3">
              {FOUNDERS.map((f) => (
                <li key={f.name}>
                  <span className="font-semibold">{f.name}</span>{" "}
                  <span className="font-mono text-[10px] text-[#555555]">({f.role})</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555555]">
              {lang === "id" ? "Alur Kerja Sama 7 Tahap" : "7-Stage Delivery Flow"}
            </p>
            <ul className="mt-1.5 space-y-1 border border-[#e4e4e4] p-3">
              {WORKFLOW_STEPS.map((st) => (
                <li key={st.step}>{st.title[lang]}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
