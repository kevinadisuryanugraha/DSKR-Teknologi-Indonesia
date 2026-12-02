"use client";

import React from "react";
import Link from "next/link";
import {
  ADVANTAGES,
  COMPANY_VALUES,
  FOUNDERS,
  SITE_INFO,
  TARGET_MARKETS,
} from "@/data/site";
import { useApp } from "@/components/Providers";
import { SectionHeader } from "@/components/CodexPrimitives";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";

export default function TentangPage() {
  const { lang } = useApp();

  const missions =
    lang === "id"
      ? [
          "Menyediakan produk dan jasa teknologi informasi yang terintegrasi sesuai dengan kebutuhan pelanggan.",
          "Mendorong percepatan digitalisasi sektor pendidikan, UMKM, dan lembaga filantropi.",
          "Mengembangkan solusi teknologi yang mampu meningkatkan produktivitas, efisiensi operasional, dan daya saing pelanggan.",
          "Menyediakan dukungan teknis berkelanjutan untuk memastikan keberlangsungan pemanfaatan teknologi.",
        ]
      : [
          "Provide integrated IT products and services aligned with each client's specific needs.",
          "Accelerate practical digitalization across educational institutions, MSMEs, and philanthropic organizations.",
          "Engineer technology solutions that measurably elevate productivity, operational efficiency, and competitiveness.",
          "Deliver continuous technical support to sustain long-term technology adoption.",
        ];

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 pb-10 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          {lang === "id" ? "02–08 · TENTANG DSKR" : "02–08 · ABOUT DSKR"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "Empat kompetensi pendiri, satu arah untuk pemerataan teknologi."
            : "Four founders, one mission toward equitable technology adoption."}
        </h1>
        <p className="mt-5 max-w-[680px] text-base leading-[1.55] text-foreground/75">
          {SITE_INFO.brand} {lang === "id"
            ? "merupakan penyedia produk dan jasa teknologi informasi terintegrasi (One-Stop IT Solution Provider) yang berfokus membantu institusi pendidikan formal dan nonformal—termasuk pondok pesantren—pelaku UMKM, serta lembaga filantropi."
            : "is an integrated One-Stop IT Solution Provider focused on empowering formal and non-formal schools, Islamic boarding schools, MSMEs, and philanthropic organizations."}
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12">
        <SpatialCard3D maxTilt={4} className="lg:col-span-5 h-full">
          <div className="h-full bg-[#111111] p-6 text-white lg:p-8">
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
          <span className="font-mono text-xs uppercase tracking-wider text-foreground/50">
            {lang === "id" ? "MISI PERUSAHAAN" : "MISSION"}
          </span>
          <ul className="mt-4 divide-y divide-hairline">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0">
                <span className="font-mono text-xs font-semibold text-foreground/45">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-[1.5] text-foreground/85">{m}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3D Organizational & Capability Architecture + Parallax */}
      <ParallaxSectionReveal className="px-4 pt-12 sm:px-6 lg:px-8 space-y-4">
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
      <section className="pt-20">
        <SectionHeader
          line1={lang === "id" ? "Nilai perusahaan" : "Core values"}
          line2={lang === "id" ? "yang kami pegang" : "guiding our craft"}
        />
        <div className="mt-8 grid gap-px border-y border-hairline bg-hairline md:grid-cols-3">
          {COMPANY_VALUES.map((val) => (
            <div key={val.num} className="bg-background p-6">
              <span className="font-mono text-xs text-foreground/45">{val.num}</span>
              <h2 className="mt-3 text-xl font-medium tracking-[-0.02em] text-foreground">
                {val.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.5] text-foreground/70">{val.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Founders */}
      <section className="pt-20">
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
                      <p className="font-mono text-xs uppercase tracking-wider text-foreground/55">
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
      <section className="pt-20">
        <SectionHeader
          line1={lang === "id" ? "Keunggulan & pasar" : "Strengths & focus"}
          line2={lang === "id" ? "yang kami layani" : "markets we serve"}
        />
        <div className="mt-8 grid gap-px border-y border-hairline bg-hairline lg:grid-cols-5">
          {ADVANTAGES.map((a) => (
            <div key={a.num} className="bg-background p-5">
              <span className="font-mono text-xs text-foreground/45">{a.num}</span>
              <h3 className="mt-2 text-base font-medium text-foreground">{a.title[lang]}</h3>
              <p className="mt-2 text-xs leading-[1.45] text-foreground/70">{a.desc[lang]}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-px border-b border-hairline bg-hairline md:grid-cols-3">
          {TARGET_MARKETS.map((m) => (
            <div key={m.tier.en} className="bg-card p-5">
              <span className="font-mono text-[10px] uppercase text-foreground/55">
                {m.tier[lang]}
              </span>
              <h3 className="mt-1.5 text-base font-medium text-foreground">{m.title[lang]}</h3>
              <p className="mt-1.5 text-xs leading-[1.45] text-foreground/70">{m.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="px-6 pt-14 text-center">
        <Link prefetch={false}
          href="/kontak/"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          <span className="size-1.5 rounded-full bg-brand" />
          {lang === "id" ? "Mulai Percakapan dengan Tim DSKR" : "Start a Conversation"}
        </Link>
      </div>
    </div>
  );
}
