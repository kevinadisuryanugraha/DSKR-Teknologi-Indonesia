"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { useApp } from "./Providers";
import { KineticText } from "./CodexPrimitives";
import { SpatialCard3D } from "./Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "./ScrollParallax";

export type CTAContext = "home" | "services" | "service-detail" | "portfolio" | "about" | "faq";

export function ExecutiveCTA({
  context = "home",
  serviceName,
  serviceSlug,
}: {
  context?: CTAContext;
  serviceName?: string;
  serviceSlug?: string;
}) {
  const { lang } = useApp();

  const copyMap: Record<CTAContext, { badge: { id: string; en: string }; title: { id: string; en: string }; sub: { id: string; en: string } }> = {
    home: {
      badge: {
        id: "TAHAP 01 · CONSULTATION & REQUIREMENT ANALYSIS",
        en: "STAGE 01 · CONSULTATION & REQUIREMENT ANALYSIS",
      },
      title: {
        id: "Transformasikan Sistem & Infrastruktur IT Institusi Anda Bersama Satu Mitra.",
        en: "Transform Your Institution's IT Systems & Infrastructure with One Accountable Partner.",
      },
      sub: {
        id: "Mulai dengan sesi pemetaan kebutuhan teknis bersama tim pendiri DSKR. Kami susun ruang lingkup, arsitektur, dan estimasi jadwal yang realistis sebelum komitmen proyek.",
        en: "Begin with a focused technical discovery session alongside DSKR's founding partners to map scope, architecture, and timeline before any commitment.",
      },
    },
    services: {
      badge: {
        id: "SOLUSI MODULAR & TERINTEGRASI",
        en: "MODULAR & INTEGRATED SOLUTIONS",
      },
      title: {
        id: "Butuh Kombinasi Sistem Custom, Jaringan, atau Colocation?",
        en: "Need Custom Software, Infrastructure, or Colocation Combined?",
      },
      sub: {
        id: "Diskusikan prioritas institusi Anda—kami bantu menyusun paket implementasi bertahap sesuai kesiapan tim dan anggaran.",
        en: "Share your priorities—we help phase the rollout cleanly around your operational team and budget.",
      },
    },
    "service-detail": {
      badge: {
        id: `KONSULTASI LAYANAN · ${(serviceName || "DSKR").toUpperCase()}`,
        en: `SERVICE CONSULTATION · ${(serviceName || "DSKR").toUpperCase()}`,
      },
      title: {
        id: `Siap Mengimplementasikan ${serviceName || "Layanan Ini"} di Organisasi Anda?`,
        en: `Ready to Deploy ${serviceName || "This Service"} for Your Organization?`,
      },
      sub: {
        id: "Sampaikan kondisi lapangan dan target Anda. Tim teknis DSKR akan menyiapkan blueprint solusi beserta rancangan deliverables tertulis.",
        en: "Tell us your operational baseline and target outcomes. Our technical partners will prepare a tailored architecture brief.",
      },
    },
    portfolio: {
      badge: {
        id: "REKAM JEJAK NYATA · KONSULTASI PROYEK",
        en: "PROVEN TRACK RECORD · PROJECT INQUIRY",
      },
      title: {
        id: "Ingin Sistem Serupa yang Disesuaikan untuk Institusi Anda?",
        en: "Want a Tailored System Built to These Standards?",
      },
      sub: {
        id: "Setiap platform di atas lahir dari kebutuhan spesifik di lapangan. Mari rancang arsitektur yang paling tepat untuk lembaga atau usaha Anda.",
        en: "Every live platform above started with a concrete operational problem. Let's scope the right architecture for your organization.",
      },
    },
    about: {
      badge: {
        id: "KOLABORASI LANGSUNG DENGAN 4 PENDIRI",
        en: "DIRECT COLLABORATION WITH 4 FOUNDERS",
      },
      title: {
        id: "Mari Bangun Fondasi Digital yang Stabil dan Berkelanjutan.",
        en: "Let's Build a Reliable, Long-Term Digital Foundation Together.",
      },
      sub: {
        id: "Dari perencanaan strategi hingga dukungan teknis harian, tim pendiri DSKR mendampingi implementasi Anda secara penuh.",
        en: "From strategic scoping to continuous technical support, DSKR's founding partners stay accountable end to end.",
      },
    },
    faq: {
      badge: {
        id: "DISKUSI TERBUKA & TRANSPARAN",
        en: "OPEN & TRANSPARENT CONSULTATION",
      },
      title: {
        id: "Masih Ada Pertanyaan Teknis atau Skema Kerja Sama?",
        en: "Have Specific Technical or Partnership Questions?",
      },
      sub: {
        id: "Tim kami siap menjelaskan alur kerja sama 7 tahap, opsi penyesuaian fitur, maupun kebutuhan infrastruktur secara langsung.",
        en: "Our team is ready to walk through our 7-stage delivery flow, customization options, or infrastructure specs directly.",
      },
    },
  };

  const active = copyMap[context];
  const contactHref = serviceSlug ? `/kontak/?layanan=${serviceSlug}` : "/kontak/";

  const guarantees =
    lang === "id"
      ? [
          "Audit kebutuhan & konsultasi awal gratis",
          "Proposal teknis & timeline tertulis transparan",
          "Pendampingan langsung tim pendiri hingga pasca-rilis",
        ]
      : [
          "Free initial discovery & requirement mapping",
          "Transparent technical proposal & clear timeline",
          "Direct founding-partner support through post-launch",
        ];

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <ParallaxSectionReveal>
        <ParallaxLayer range={10}>
          <SpatialCard3D maxTilt={3} className="rounded-2xl">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
              <div
                aria-hidden="true"
                className="bg-dash-grid pointer-events-none absolute inset-0 opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/10 blur-3xl"
              />

              <div className="relative z-10 grid grid-cols-1 items-stretch lg:grid-cols-12">
                {/* Left: Executive Copy & High-Trust Actions */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-11">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-foreground">
                      <ShieldCheck className="size-3.5" />
                      {active.badge[lang]}
                    </span>

                    <h2 className="mt-5 text-balance text-2xl font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.35rem]">
                      {active.title[lang]}
                    </h2>

                    <p className="mt-4 max-w-[580px] text-sm leading-[1.6] text-white/75 sm:text-base">
                      {active.sub[lang]}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {guarantees.map((g) => (
                        <li
                          key={g}
                          className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs leading-[1.4] text-white/85"
                        >
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        prefetch={false}
                        href={contactHref}
                        className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] text-brand-foreground transition-transform hover:opacity-95"
                      >
                        <KineticText
                          text={
                            lang === "id"
                              ? "Jadwalkan Konsultasi Eksekutif"
                              : "Book Executive Consultation"
                          }
                        />
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <a
                        href={SITE_INFO.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/12"
                      >
                        <MessageSquare className="size-4 text-brand" />
                        <span>{lang === "id" ? "Diskusi via WhatsApp" : "Chat via WhatsApp"}</span>
                      </a>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-white/55">
                      <a
                        href={`mailto:${SITE_INFO.contact.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-white"
                      >
                        <Mail className="size-3.5 text-brand" />
                        {SITE_INFO.contact.email}
                      </a>
                      <span>•</span>
                      <span>{SITE_INFO.contact.hours[lang]}</span>
                      <span>•</span>
                      <span>
                        {lang === "id" ? "Respon < 1 Hari Kerja" : "Response < 1 Business Day"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Real Studio Architecture Visual Preview */}
                <div className="relative min-h-[240px] border-t border-white/10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <img
                    src="/images/hero-architecture.jpg"
                    alt="DSKR Engineering Studio"
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#111111_0%,rgba(17,17,17,0.35)_55%,rgba(17,17,17,0.15)_100%)] lg:bg-[linear-gradient(to_right,#111111_0%,rgba(17,17,17,0.28)_45%,rgba(17,17,17,0.1)_100%)]"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-black/75 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-brand">
                        DSKR TEKNOLOGI INDONESIA
                      </span>
                      <span className="font-mono text-[10px] text-white/60">2026</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-[1.45] text-white/85">
                      {lang === "id"
                        ? "One-Stop IT Solution Provider — 7 Kategori Layanan, 4 Pendiri Spesialis, Pendampingan Penuh."
                        : "One-Stop IT Solution Provider — 7 Service Tiers, 4 Specialist Founders, End-to-End Delivery."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpatialCard3D>
        </ParallaxLayer>
      </ParallaxSectionReveal>
    </section>
  );
}
