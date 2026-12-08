"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site";
import { useApp } from "@/components/Providers";
import { KineticText } from "@/components/CodexPrimitives";
import { ArchStack3D, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";
import { ExecutiveCTA } from "@/components/ExecutiveCTA";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { lang } = useApp();
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  const previewImageMap: Record<string, string> = {
    "custom-system-development": "/images/showcase-edtech.webp",
    "it-training-development": "/images/showcase-school.webp",
    "it-infrastructure": "/images/hero-architecture.webp",
    "hardware-procurement": "/images/hero-architecture.webp",
    "domain-hosting": "/images/showcase-business.webp",
    "ai-integration-api": "/images/showcase-ai.webp",
    "server-colocation": "/images/hero-architecture.webp",
  };
  const previewImage = previewImageMap[service.slug] || "/images/hero-architecture.webp";

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 pb-10 sm:px-6 lg:px-8">
        <Link prefetch={false}
          href="/layanan/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground/60 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {lang === "id" ? "Semua Layanan" : "All Services"}
        </Link>

        <div className="mt-5 flex items-center gap-3">
          <span className="rounded bg-brand px-2.5 py-1 font-mono text-xs font-bold text-brand-foreground">
            SERVICE {service.num}
          </span>
          <span className="font-mono text-xs uppercase text-foreground/50">
            DSKR TEKNOLOGI INDONESIA
          </span>
        </div>

        <h1 className="mt-4 max-w-[820px] text-[clamp(2.2rem,4.3vw,4.25rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {service.title[lang]}
        </h1>
        <p className="mt-4 max-w-[660px] text-lg leading-[1.5] text-foreground/75">
          {service.summary[lang]}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link prefetch={false}
            href={`/kontak/?layanan=${service.slug}`}
            className="group inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            <span className="size-1.5 rounded-full bg-brand" />
            <KineticText text={lang === "id" ? "Jadwalkan Konsultasi Layanan" : "Book Service Consultation"} />
          </Link>
          <Link prefetch={false}
            href="/portofolio/"
            className="inline-flex h-11 items-center rounded-md border border-hairline px-5 text-sm font-medium text-foreground hover:bg-accent"
          >
            {lang === "id" ? "Tinjau 27 Karya Terverifikasi" : "Inspect 27 Live Works"}
          </Link>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-hairline bg-card">
          <img
            src={previewImage}
            alt={service.title[lang]}
            className="aspect-[21/9] w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Sub-items + Code/Blueprint Split */}
      <div className="grid gap-px border-y border-hairline bg-hairline lg:grid-cols-12">
        <div className="min-w-0 bg-background p-5 sm:p-6 lg:col-span-7 lg:p-8">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {lang === "id" ? "Cakupan Sub-Layanan" : "Included Capabilities"}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {service.subItems.map((sub) => (
              <SpatialCard3D key={sub.name.en} maxTilt={5} className="h-full rounded-lg">
                <div className="min-w-0 h-full rounded-lg border border-hairline bg-card p-4">
                  <p className="text-sm font-medium text-foreground">{sub.name[lang]}</p>
                  <p className="mt-1.5 text-xs leading-[1.5] text-foreground/70">{sub.desc[lang]}</p>
                </div>
              </SpatialCard3D>
            ))}
          </div>
        </div>

        <SpatialCard3D maxTilt={4} className="lg:col-span-5 h-full">
          <div className="flex h-full min-w-0 flex-col justify-between bg-[#08162E] p-5 sm:p-6 text-white lg:p-8">
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
              <div className="flex min-w-0 items-center gap-2">
                <Terminal className="size-4 shrink-0 text-[#93C5FD]" />
                <span className="truncate font-mono text-xs text-white/85">{service.codeSnippetTitle}</span>
              </div>
              <span className="shrink-0 rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#93C5FD]">
                SPEC
              </span>
            </div>
            <pre className="my-5 max-w-full overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-[1.6] text-white/90">
              <code>{service.codeSnippet}</code>
            </pre>
          </div>

          <div className="space-y-4 border-t border-white/15 pt-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                {lang === "id" ? "Cocok Untuk" : "Ideal For"}
              </p>
              <ul className="mt-2 space-y-1.5">
                {service.fits.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-white/90">
                    <span className="size-1.5 rounded-full bg-brand" />
                    <span>{f[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                {lang === "id" ? "Deliverables" : "Deliverables"}
              </p>
              <ul className="mt-2 space-y-1.5">
                {service.deliverables.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-white/90">
                    <CheckCircle2 className="size-3.5 shrink-0 text-[#93C5FD]" />
                    <span>{d[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </SpatialCard3D>
      </div>

      {/* 3D Module Architecture Context + Parallax */}
      <div className="px-4 pt-12 sm:px-6 lg:px-8">
        <ParallaxLayer range={14}>
          <ParallaxSectionReveal>
            <ArchStack3D context="service-detail" highlightTitle={service.shortTitle[lang]} />
          </ParallaxSectionReveal>
        </ParallaxLayer>
      </div>

      {/* Other Services Grid */}
      <div className="px-4 pt-16 sm:px-6 lg:px-8">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
          {lang === "id" ? "Kategori Layanan Lainnya" : "Other Service Categories"}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <Link prefetch={false}
              key={o.slug}
              href={`/layanan/${o.slug}/`}
              className="group flex flex-col justify-between bg-background p-5 transition-colors hover:bg-card"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-foreground/45">{o.num}</span>
                <ArrowUpRight className="size-4 text-foreground/40 group-hover:text-foreground" />
              </div>
              <div className="mt-4">
                <p className="text-base font-medium text-foreground">{o.title[lang]}</p>
                <p className="mt-1 text-xs text-foreground/65">{o.tagline[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <ExecutiveCTA
        context="service-detail"
        serviceName={service.title[lang]}
        serviceSlug={service.slug}
      />
    </div>
  );
}
