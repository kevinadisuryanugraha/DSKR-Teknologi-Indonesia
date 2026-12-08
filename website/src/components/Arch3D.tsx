"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { animate, stagger } from "animejs";
import { ArrowUpRight, Box, Cpu, Layers, Server, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "./Providers";
import { ShadcnBadge } from "./ui/shadcn-primitives";

/**
 * KokonutUI + 21st.dev + Motion.dev 3D Spatial Tilt Card
 * Applies spring-physics 3D tilt & pointer glare on fine pointers,
 * with clean flat fallback on touch devices and reduced-motion.
 */
export function SpatialCard3D({
  children,
  className,
  innerClassName,
  glowColor = "rgba(229, 255, 93, 0.16)",
  maxTilt = 6,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  glowColor?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}% ${mouseY}%, ${glowColor}, transparent 65%)`;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setFinePointer(mq.matches && !reduced.matches);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!finePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    mouseX.set(px * 100);
    mouseY.set(py * 100);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
  };

  const handleLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className={cn("min-w-0", className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          finePointer
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className={cn(
          "relative h-full w-full min-w-0 rounded-[inherit] transition-shadow duration-300 will-change-transform",
          innerClassName
        )}
      >
        {finePointer ? (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:opacity-100"
          />
        ) : null}
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Bklit.com-inspired Dark Architectural Telemetry Deck
 * Animated via Anime.js stagger equalizer & signal nodes.
 */
export function BklitTelemetryHUD({
  title,
  metrics,
  className,
}: {
  title: string;
  metrics: { label: string; value: string; delta?: string }[];
  className?: string;
}) {
  const hudRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = hudRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const bars = root.querySelectorAll(".bklit-bar");
    const anim = animate(bars, {
      scaleY: [0.35, 1, 0.5],
      opacity: [0.55, 1, 0.65],
      duration: 1400,
      delay: stagger(90, { from: "center" }),
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });

    return () => {
      anim.pause();
    };
  }, []);

  return (
    <div
      ref={hudRef}
      className={cn(
        "min-w-0 rounded-xl border border-white/10 bg-[#08162E] p-4 sm:p-5 text-white shadow-[0_18px_40px_-14px_rgba(1,32,72,0.45)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-brand shadow-[0_0_10px_#d92b33]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/85">
            {title}
          </span>
        </div>
        <div className="flex h-4 items-end gap-1" aria-hidden="true">
          {[10, 16, 12, 18, 14, 9, 15, 11].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}px`, transformOrigin: "bottom" }}
              className="bklit-bar w-1 rounded-[1px] bg-[#93C5FD]/85"
            />
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="min-w-0 rounded-lg border border-white/10 bg-[#0E2042] px-3.5 py-3"
          >
            <p className="truncate font-mono text-[10px] uppercase tracking-wider text-white/60">
              {m.label}
            </p>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-satoshi text-xl font-medium tracking-[-0.03em] text-white">
                {m.value}
              </span>
              {m.delta ? (
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#93C5FD]">
                  {m.delta}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export type ArchSceneContext =
  | "home"
  | "services"
  | "service-detail"
  | "portfolio"
  | "about"
  | "faq"
  | "contact"
  | "privacy"
  | "not-found";

/**
 * Real-Visual 3D Architectural Showcase Stage
 * Replaces synthetic floating wireframe layers with genuine DSKR photography &
 * live production screenshots inside a 3D tilt-enabled architectural deck.
 */
export function ArchStack3D({
  context = "home",
  highlightTitle,
  className,
}: {
  context?: ArchSceneContext;
  highlightTitle?: string;
  className?: string;
}) {
  const { lang } = useApp();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [activeLayer, setActiveLayer] = useState<number>(0);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = el.querySelectorAll(".arch-pulse-node");
    const animNodes = animate(nodes, {
      scale: [0.85, 1.25],
      opacity: [0.5, 1],
      duration: 1300,
      delay: stagger(140),
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });

    return () => {
      animNodes.pause();
    };
  }, []);

  const contextHeader: Record<ArchSceneContext, { id: string; en: string }> = {
    home: {
      id: "ARSITEKTUR SOLUSI NYATA · 7 LAYANAN",
      en: "REAL SOLUTION ARCHITECTURE · 7 SERVICES",
    },
    services: {
      id: "ETALASE IMPLEMENTASI LAYANAN DSKR",
      en: "DSKR REAL IMPLEMENTATION SHOWCASE",
    },
    "service-detail": {
      id: `VISUAL MODUL · ${highlightTitle || "LAYANAN"}`,
      en: `MODULE PREVIEW · ${highlightTitle || "SERVICE"}`,
    },
    portfolio: {
      id: "PRATINJAU KARYA NYATA PENDIRI",
      en: "LIVE FOUNDER WORK PREVIEW",
    },
    about: {
      id: "STUDIO REKAYASA & KOLABORASI 4 PENDIRI",
      en: "ENGINEERING STUDIO & 4 FOUNDERS",
    },
    faq: {
      id: "STANDAR IMPLEMENTASI & DUKUNGAN",
      en: "DELIVERY & SUPPORT STANDARDS",
    },
    contact: {
      id: "TAHAP 01–07 · DARI DISKUSI KE PRODUKSI",
      en: "STAGES 01–07 · DISCOVERY TO PRODUCTION",
    },
    privacy: {
      id: "ARSITEKTUR STATIS ZERO-TRACKING",
      en: "ZERO-TRACKING STATIC ARCHITECTURE",
    },
    "not-found": {
      id: "ROUTING STATIS TERVERIFIKASI",
      en: "VERIFIED STATIC ROUTING",
    },
  };

  const layers = [
    {
      code: "01",
      icon: Server,
      tabLabel: lang === "id" ? "Studio" : "Studio",
      badge: lang === "id" ? "STUDIO & INFRASTRUKTUR" : "STUDIO & INFRASTRUCTURE",
      title: lang === "id" ? "Arsitektur Sistem & Infrastruktur IT" : "System & IT Infrastructure Architecture",
      sub:
        lang === "id"
          ? "Perancangan sistem informasi, manajemen server, keamanan jaringan, dan layanan colocation terintegrasi."
          : "Integrated information systems, server infrastructure, network security, and colocation services.",
      image: "/images/hero-architecture.webp",
      imageCaption: "DSKR Engineering Command & Infrastructure",
      link: "/layanan/it-infrastructure/",
      nodes: ["Custom Systems", "Network Sec", "Server Colocation"],
    },
    {
      code: "02",
      icon: Layers,
      tabLabel: lang === "id" ? "Pendidikan" : "Education",
      badge: lang === "id" ? "IMPLEMENTASI PENDIDIKAN" : "EDUCATION DEPLOYMENT",
      title: lang === "id" ? "Platform Produktivitas & Portal Sekolah" : "EdTech & School Portal Platforms",
      sub:
        lang === "id"
          ? "Tampilan produksi nyata KLASSA Edutech & sistem digital institusi pendidikan untuk guru dan siswa."
          : "Live production interface of KLASSA Edutech and institutional school platforms.",
      image: "/images/showcase-edtech.webp",
      imageCaption: "klassa-edutech.com — Live Production",
      link: "https://klassa-edutech.com/",
      external: true,
      nodes: ["KLASSA Edutech", "PPDB & CBT", "IT Training"],
    },
    {
      code: "03",
      icon: Cpu,
      tabLabel: lang === "id" ? "AI & API" : "Applied AI",
      badge: lang === "id" ? "AI & OTOMASI REAL-TIME" : "APPLIED AI & AUTOMATION",
      title: lang === "id" ? "Integrasi AI, API & Telemetri Operasional" : "Applied AI, APIs & Real-Time Telemetry",
      sub:
        lang === "id"
          ? "Eksplorasi langsung sistem berbasis AI, dashboard data real-time, dan otomasi alur kerja."
          : "Live AI-driven workflows, real-time analytics dashboards, and API automation.",
      image: "/images/showcase-ai.webp",
      imageCaption: "vikoagent.xyz — Live Telemetry UI",
      link: "https://vikoagent.xyz/",
      external: true,
      nodes: ["AI Knowledge Base", "API Solutions", "Workflow Auto"],
    },
  ];

  const current = layers[activeLayer];
  const SelectedIcon = current.icon;

  return (
    <div
      ref={sceneRef}
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl border border-hairline bg-card/80 p-4 sm:p-6",
        className
      )}
    >
      <div className="flex flex-col gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <ShadcnBadge variant="brand">LIVE VISUAL</ShadcnBadge>
          <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-foreground/75">
            {contextHeader[context][lang]}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {layers.map((l, idx) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setActiveLayer(idx)}
              className={cn(
                "min-h-[34px] rounded border px-2.5 py-1 font-mono text-[11px] transition-colors",
                activeLayer === idx
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-hairline bg-background text-foreground/65 hover:text-foreground"
              )}
            >
              {l.code} · {l.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left: Real Framed Image Stage inside 3D Tilt Container */}
        <SpatialCard3D maxTilt={4} className="lg:col-span-7 rounded-xl">
          <div className="illo-frame relative overflow-hidden rounded-xl border border-hairline bg-[#08162E]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08162E]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.imageCaption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="size-full object-cover object-top"
                  loading="lazy"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(to_top,rgba(17,17,17,0.88)_0%,transparent_100%)]"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded bg-black/75 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                  <span className="arch-pulse-node size-2 rounded-full bg-brand" />
                  {current.imageCaption}
                </span>
                {current.external ? (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-brand px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-brand-foreground"
                  >
                    Live
                    <ArrowUpRight className="size-3" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </SpatialCard3D>

        {/* Right: Architectural Details & Layer Switcher */}
        <div className="flex min-w-0 flex-col justify-between space-y-3 lg:col-span-5">
          <div className="rounded-xl border border-hairline bg-background p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded bg-[#012048] text-white">
                  <SelectedIcon className="size-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-foreground/60">
                  {current.badge}
                </span>
              </div>
              <Box className="size-4 text-foreground/40" />
            </div>

            <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-foreground">
              {current.title}
            </h3>
            <p className="mt-1.5 text-sm leading-[1.5] text-foreground/70">
              {current.sub}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-hairline pt-3">
              {current.nodes.map((node) => (
                <span
                  key={node}
                  className="inline-flex items-center gap-1.5 rounded border border-hairline bg-card px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                >
                  <ShieldCheck className="size-3 text-foreground/60" />
                  {node}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {layers.map((l, idx) => (
              <button
                key={l.code}
                type="button"
                aria-label={`${l.code} · ${l.tabLabel}: ${l.title}`}
                aria-pressed={activeLayer === idx}
                onClick={() => setActiveLayer(idx)}
                className={cn(
                  "overflow-hidden rounded-lg border p-1 transition-all cursor-pointer",
                  activeLayer === idx
                    ? "border-foreground ring-2 ring-brand"
                    : "border-hairline opacity-70 hover:opacity-100"
                )}
              >
                <img
                  src={l.image}
                  alt={l.title}
                  className="aspect-[16/10] w-full rounded object-cover object-top"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
