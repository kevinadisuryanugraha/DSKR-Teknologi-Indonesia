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
        id: "TAHAP 01 · PEMETAAN KEBUTUHAN & ARSITEKTUR",
        en: "STAGE 01 · REQUIREMENT MAPPING & ARCHITECTURE",
      },
      title: {
        id: "Satukan Sistem, Infrastruktur, dan Kesiapan Tim Anda Bersama Satu Mitra Ahli.",
        en: "Unify Systems, Infrastructure, and Team Readiness with One Accountable Partner.",
      },
      sub: {
        id: "Mulai lewat sesi pemetaan teknis langsung bersama tim pendiri DSKR. Anda menerima peta ruang lingkup, arsitektur sistem, serta jadwal pengerjaan realistis sebelum komitmen kontrak.",
        en: "Start with a technical discovery session alongside DSKR's founding partners. Receive a structured scope, architecture map, and realistic schedule before any commitment.",
      },
    },
    services: {
      badge: {
        id: "SOLUSI MODULAR & TERINTEGRASI",
        en: "MODULAR & INTEGRATED SOLUTIONS",
      },
      title: {
        id: "Perlu Kombinasi Aplikasi Custom, Jaringan, atau Colocation?",
        en: "Need Custom Software, Network Hardening, or Colocation Combined?",
      },
      sub: {
        id: "Sampaikan prioritas paling mendesak di lembaga Anda—kami bantu menyusun implementasi bertahap yang selaras dengan kesiapan operator dan anggaran.",
        en: "Share your most urgent operational priorities—we structure a phased rollout aligned with team readiness and budget.",
      },
    },
    "service-detail": {
      badge: {
        id: `KONSULTASI TEKNIS · ${(serviceName || "DSKR").toUpperCase()}`,
        en: `TECHNICAL CONSULTATION · ${(serviceName || "DSKR").toUpperCase()}`,
      },
      title: {
        id: `Siap Menerapkan ${serviceName || "Layanan Ini"} di Organisasi Anda?`,
        en: `Ready to Deploy ${serviceName || "This Service"} Across Your Organization?`,
      },
      sub: {
        id: "Ceritakan kondisi lapangan dan target Anda. Tim inti DSKR akan menyiapkan rancangan arsitektur solusi beserta rincian deliverables tertulis.",
        en: "Share your operational baseline and target goals. Our technical partners will prepare an architecture brief with explicit deliverables.",
      },
    },
    portfolio: {
      badge: {
        id: "REKAM JEJAK NYATA · DISKUSI PROYEK",
        en: "PROVEN TRACK RECORD · PROJECT BRIEFING",
      },
      title: {
        id: "Ingin Sistem Serupa yang Disesuaikan dengan Tata Kelola Institusi Anda?",
        en: "Want a Comparable System Built to Your Organization's Governance?",
      },
      sub: {
        id: "Setiap platform di atas dibangun dari tantangan operasional nyata di lapangan. Mari petakan arsitektur yang paling tepat untuk lembaga atau usaha Anda.",
        en: "Every platform above solves real-world operational friction. Let's map the right architecture for your institution or business.",
      },
    },
    about: {
      badge: {
        id: "KEMITRAAN LANGSUNG DENGAN 4 PENDIRI",
        en: "DIRECT ACCOUNTABILITY WITH 4 FOUNDERS",
      },
      title: {
        id: "Bangun Fondasi Digital yang Stabil, Aman, dan Sepenuhnya Anda Kendalikan.",
        en: "Build a Reliable, Secure Digital Foundation You Fully Control.",
      },
      sub: {
        id: "Dari pemetaan awal hingga pelatihan operator dan pemeliharaan pasca-rilis, empat pendiri DSKR mengawal eksekusi secara utuh.",
        en: "From initial discovery through operator training and post-launch care, DSKR's four founders remain accountable end to end.",
      },
    },
    faq: {
      badge: {
        id: "KLARIFIKASI TERBUKA & TANPA KOMITMEN",
        en: "OPEN & NO-OBLIGATION CLARIFICATION",
      },
      title: {
        id: "Ingin Memastikan Kesesuaian Teknis atau Skema Kerja Sama?",
        en: "Need Clarity on Technical Scope or Partnership Terms?",
      },
      sub: {
        id: "Diskusikan alur 7 tahap, kepemilikan akses domain/server, opsi penyesuaian modul, hingga kebutuhan hardware secara langsung dengan tim inti kami.",
        en: "Walk through our 7-stage delivery process, client credential ownership, custom scope options, and hardware requirements directly with our core team.",
      },
    },
  };

  const active = copyMap[context];
  const contactHref = serviceSlug ? `/kontak/?layanan=${serviceSlug}` : "/kontak/";

  const guarantees =
    lang === "id"
      ? [
          "Sesi pemetaan kebutuhan teknis awal gratis bersama tim inti",
          "Proposal ruang lingkup, arsitektur & jadwal tertulis transparan",
          "Serah terima SOP, pelatihan staf & kontrol akses milik klien",
        ]
      : [
          "Free technical discovery session with our core team",
          "Written scope, architecture brief & transparent milestones",
          "SOP handover, staff onboarding & full client credential ownership",
        ];

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <ParallaxSectionReveal>
        <ParallaxLayer range={10}>
          <SpatialCard3D maxTilt={3} className="rounded-2xl">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#08162E] text-white shadow-[0_24px_60px_-20px_rgba(1,32,72,0.55)]">
              <div
                aria-hidden="true"
                className="bg-dash-grid pointer-events-none absolute inset-0 opacity-35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[#b71c23]/20 blur-3xl"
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

                    <p className="mt-4 max-w-[580px] text-sm leading-[1.6] text-white/80 sm:text-base">
                      {active.sub[lang]}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {guarantees.map((g) => (
                        <li
                          key={g}
                          className="flex items-start gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs leading-[1.4] text-white/90"
                        >
                          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#93C5FD]" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-white/15 pt-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        prefetch={false}
                        href={contactHref}
                        className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] text-brand-foreground transition-transform hover:opacity-95"
                      >
                        <KineticText
                          text={
                            lang === "id"
                              ? "Konsultasikan Kebutuhan Sistem"
                              : "Book Technical Consultation"
                          }
                        />
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <a
                        href={SITE_INFO.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 bg-white/[0.07] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
                      >
                        <MessageSquare className="size-4 text-[#93C5FD]" />
                        <span>{lang === "id" ? "Diskusi via WhatsApp" : "Chat via WhatsApp"}</span>
                      </a>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-white/70">
                      <a
                        href={`mailto:${SITE_INFO.contact.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-white"
                      >
                        <Mail className="size-3.5 text-[#93C5FD]" />
                        {SITE_INFO.contact.email}
                      </a>
                      <span>•</span>
                      <span>{SITE_INFO.contact.hours[lang]}</span>
                      <span>•</span>
                      <span>
                        {lang === "id" ? "Tanpa Komitmen Awal Mengikat" : "No-Obligation Discovery"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Real Studio Architecture Visual Preview */}
                <div className="relative min-h-[240px] border-t border-white/10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <img
                    src="/images/hero-architecture.webp"
                    alt="DSKR Engineering Studio"
                    className="size-full object-cover"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#08162E_0%,rgba(8,22,46,0.38)_55%,rgba(8,22,46,0.18)_100%)] lg:bg-[linear-gradient(to_right,#08162E_0%,rgba(8,22,46,0.32)_45%,rgba(8,22,46,0.12)_100%)]"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#08162E]/85 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FCA5A5]">
                        PT DSKR TEKNOLOGI INDONESIA
                      </span>
                      <span className="font-mono text-[10px] text-white/70">2026</span>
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
