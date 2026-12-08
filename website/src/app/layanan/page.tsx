"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, WORKFLOW_STEPS } from "@/data/site";
import { useApp } from "@/components/Providers";
import { EndpointPixelGrid, KineticText, SectionHeader, ServiceVisual } from "@/components/CodexPrimitives";
import { ArchStack3D, BklitTelemetryHUD, SpatialCard3D } from "@/components/Arch3D";
import { SmartSchoolSpotlight } from "@/components/SmartSchoolSpotlight";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";
import { ExecutiveCTA } from "@/components/ExecutiveCTA";

export default function LayananPage() {
  const { lang } = useApp();

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 pb-10 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          {lang === "id" ? "EKOSISTEM 7 LAYANAN IT" : "7 CORE IT CAPABILITIES"}
        </span>
        <h1 className="mt-5 max-w-[820px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id"
            ? "Tujuh kapabilitas IT dalam satu komando eksekusi."
            : "Seven core IT disciplines under single-point accountability."}
        </h1>
        <p className="mt-5 max-w-[640px] text-base leading-[1.55] text-foreground/75">
          {lang === "id"
            ? "Gunakan satu layanan prioritas atau gabungkan aplikasi custom, jaringan, hardware, AI, hingga pelatihan tim menjadi ekosistem utuh yang siap beroperasi."
            : "Engage one priority discipline or unify custom software, networking, hardware, AI, and staff training into one coherent architecture."}
        </p>

        {/* Bukti visual: antarmuka yang benar-benar berjalan, bukan mockup */}
        <ParallaxSectionReveal className="mt-7">
          <div className="grid max-w-[860px] grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              "custom-system-development",
              "it-training-development",
              "domain-hosting",
              "ai-integration-api",
            ].map((slug) => (
              <ServiceVisual key={slug} slug={slug} lang={lang} className="group" />
            ))}
          </div>
        </ParallaxSectionReveal>

        <ParallaxSectionReveal className="mt-8 space-y-4">
          <ParallaxLayer range={10}>
            <BklitTelemetryHUD
              title="DSKR // 7-SERVICE INFRASTRUCTURE MATRIX"
              metrics={[
                { label: lang === "id" ? "Kategori Layanan" : "Service Tiers", value: "07", delta: "MODULAR" },
                { label: lang === "id" ? "Alur Kerja Sama" : "Delivery Stages", value: "07", delta: "SOP" },
                { label: lang === "id" ? "Dukungan Teknis" : "Support", value: "Continuous", delta: "ACTIVE" },
              ]}
            />
          </ParallaxLayer>
          <ParallaxLayer range={14}>
            <ArchStack3D context="services" />
          </ParallaxLayer>
        </ParallaxSectionReveal>
      </div>

      {/* Flagship Concept Spotlight: Smart School Ecosystem */}
      <SmartSchoolSpotlight className="px-4 pb-10 sm:px-6 lg:px-8" />

      {/* 7 Services Matrix */}
      <div className="grid grid-cols-1 gap-px border-y border-hairline bg-hairline md:grid-cols-2">
        {SERVICES.map((srv, idx) => (
          <SpatialCard3D key={srv.slug} maxTilt={4} className="h-full bg-background">
            <div
              className="group relative flex h-full flex-col justify-between overflow-hidden bg-background p-6 lg:p-8 [--cell:#edf3ff] [--scrim:#ffffff] hover:bg-[#f4f7fc] hover:[--cell:#b71c23] hover:[--scrim:#f4f7fc] dark:[--cell:#172744] dark:[--scrim:#0b1322] dark:hover:bg-[#111d33] dark:hover:[--cell:#d92b33] dark:hover:[--scrim:#111d33]"
            >
            <EndpointPixelGrid seed={idx + 3} />
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="flex size-8 items-center justify-center rounded bg-[#012048] font-mono text-xs font-semibold text-white dark:bg-[#172744]">
                  {srv.num}
                </span>
                <Link prefetch={false}
                  href={`/layanan/${srv.slug}/`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs uppercase text-foreground/75 hover:text-foreground"
                >
                  <KineticText text={lang === "id" ? "Buka Detail" : "Open Spec"} />
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <h2 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-foreground">
                {srv.title[lang]}
              </h2>

              <ServiceVisual slug={srv.slug} lang={lang} className="mt-4" />

              <p className="mt-4 text-sm leading-[1.5] text-foreground/75">{srv.summary[lang]}</p>

              <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                {srv.subItems.slice(0, 2).map((sub) => (
                  <li key={sub.name.en} className="flex items-start gap-2 text-xs text-foreground/80">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-foreground/65" />
                    <span>
                      <strong className="font-medium text-foreground">{sub.name[lang]}</strong> —{" "}
                      {sub.desc[lang]}
                    </span>
                  </li>
                ))}
                {srv.subItems.length > 2 ? (
                  <li className="pl-[22px] font-mono text-[11px] uppercase tracking-wider text-foreground/65">
                    {lang === "id"
                      ? `+ ${srv.subItems.length - 2} modul lain`
                      : `+ ${srv.subItems.length - 2} more modules`}
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <Link prefetch={false}
                href={`/layanan/${srv.slug}/`}
                className="inline-flex min-h-[40px] items-center font-mono text-xs font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4"
              >
                {lang === "id" ? "Lihat ruang lingkup & alur →" : "View full scope →"}
              </Link>
              <Link prefetch={false}
                href={`/kontak/?layanan=${srv.slug}`}
                className="inline-flex min-h-[40px] items-center rounded bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
              >
                {lang === "id" ? "Konsultasi" : "Consult"}
              </Link>
            </div>
            </div>
          </SpatialCard3D>
        ))}
      </div>

      {/* Workflow Recap */}
      <section className="pt-20">
        <SectionHeader
          line1={lang === "id" ? "Tujuh langkah yang sama" : "The same seven-step"}
          line2={lang === "id" ? "untuk setiap layanan" : "delivery discipline"}
        />
        <div className="mt-8 grid grid-cols-1 gap-px border-y border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((st) => (
            <div key={st.step} className="bg-background p-5">
              <span className="font-mono text-xs font-semibold text-foreground/65">{st.step}</span>
              <h3 className="mt-2 text-base font-medium text-foreground">{st.title[lang]}</h3>
              <p className="mt-1.5 text-xs leading-[1.45] text-foreground/70">{st.desc[lang]}</p>
            </div>
          ))}
          <div className="flex flex-col justify-between bg-card p-5">
            <div>
              <span className="rounded bg-brand px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-foreground">
                READY
              </span>
              <h3 className="mt-2 text-base font-medium text-foreground">
                {lang === "id" ? "Mulai dari Consultation" : "Start at Consultation"}
              </h3>
            </div>
            <Link prefetch={false}
              href="/kontak/"
              className="mt-4 inline-flex h-10 items-center justify-center rounded bg-primary px-4 text-xs font-semibold text-primary-foreground"
            >
              {lang === "id" ? "Jadwalkan Konsultasi →" : "Book Consultation →"}
            </Link>
          </div>
        </div>
      </section>

      <ExecutiveCTA context="services" />
    </div>
  );
}
