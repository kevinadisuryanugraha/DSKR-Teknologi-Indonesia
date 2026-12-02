"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { animate, stagger } from "animejs";
import { Box, Cpu, Layers, Server, ShieldCheck } from "lucide-react";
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
        "min-w-0 rounded-xl border border-white/10 bg-[#111111] p-4 sm:p-5 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-brand shadow-[0_0_10px_#e5ff5d]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/80">
            {title}
          </span>
        </div>
        <div className="flex h-4 items-end gap-1" aria-hidden="true">
          {[10, 16, 12, 18, 14, 9, 15, 11].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}px`, transformOrigin: "bottom" }}
              className="bklit-bar w-1 rounded-[1px] bg-brand/85"
            />
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="min-w-0 rounded-lg border border-white/10 bg-[#181818] px-3.5 py-3"
          >
            <p className="truncate font-mono text-[10px] uppercase tracking-wider text-white/50">
              {m.label}
            </p>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-satoshi text-xl font-medium tracking-[-0.03em] text-white">
                {m.value}
              </span>
              {m.delta ? (
                <span className="rounded bg-brand/15 px-1.5 py-0.5 font-mono text-[10px] text-brand">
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
 * 3D Isometric Architectural Stack Scene
 * Combines Anime.js node pulse + Motion.dev 3D perspective planes +
 * KokonutUI/21st.dev interactive angle controls + ui.shadcn badges.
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
  const [viewMode, setViewMode] = useState<"perspective" | "stack" | "blueprint">("perspective");
  const [activeLayer, setActiveLayer] = useState<number>(0);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = el.querySelectorAll(".arch-pulse-node");
    const animNodes = animate(nodes, {
      scale: [0.85, 1.3],
      opacity: [0.4, 1],
      duration: 1300,
      delay: stagger(140),
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });

    const packets = el.querySelectorAll(".arch-signal-packet");
    const animPackets = animate(packets, {
      translateY: [0, 26],
      opacity: [0, 1, 0],
      duration: 1500,
      delay: stagger(280),
      ease: "inOutQuad",
      loop: true,
    });

    return () => {
      animNodes.pause();
      animPackets.pause();
    };
  }, []);

  const contextHeader: Record<ArchSceneContext, { id: string; en: string }> = {
    home: {
      id: "ARSITEKTUR EKOSISTEM 3D · 7 LAYANAN",
      en: "3D ECOSYSTEM ARCHITECTURE · 7 SERVICES",
    },
    services: {
      id: "PETA LAPISAN TEKNOLOGI DSKR",
      en: "DSKR TECHNOLOGY LAYER STACK",
    },
    "service-detail": {
      id: `ARSITEKTUR MODUL · ${highlightTitle || "LAYANAN"}`,
      en: `MODULE ARCHITECTURE · ${highlightTitle || "SERVICE"}`,
    },
    portfolio: {
      id: "TOPOLOGI 27 REKAM JEJAK PENDIRI",
      en: "27 FOUNDER BUILDS TOPOLOGY",
    },
    about: {
      id: "KOLABORASI 4 PENDIRI · 3 NILAI INTI",
      en: "4 FOUNDERS · 3 CORE VALUES ARCHITECTURE",
    },
    faq: {
      id: "MODEL KEPATUHAN & DUKUNGAN",
      en: "SUPPORT & GOVERNANCE MODEL",
    },
    contact: {
      id: "ARSITEKTUR DELIVERY 7 TAHAP",
      en: "7-STAGE DELIVERY ARCHITECTURE",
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
      code: "L3",
      icon: Layers,
      badge: "FRONTEND & PORTAL",
      title: lang === "id" ? "Lapisan Aplikasi & Pengalaman" : "Experience & Application Layer",
      sub:
        lang === "id"
          ? "Custom Web, PPDB, CBT, HRIS, Portal Filantropi & PWA"
          : "Custom Web, Admissions, CBT, HRIS, Nonprofit Portals & PWA",
      nodes: ["Next.js SSG", "Custom Apps", "PWA Ready"],
      metric: "UX · 100%",
    },
    {
      code: "L2",
      icon: Cpu,
      badge: "INTELLIGENCE & API",
      title: lang === "id" ? "Lapisan AI, API & Pelatihan" : "AI, API & Enablement Layer",
      sub:
        lang === "id"
          ? "AI Knowledge Base, Chatbot 24/7, Automasi API & AI Training"
          : "AI Knowledge Base, 24/7 Chatbot, API Automation & AI Training",
      nodes: ["AI Agent", "API Gateway", "Staff Training"],
      metric: "AUTO · 24/7",
    },
    {
      code: "L1",
      icon: Server,
      badge: "CORE INFRASTRUCTURE",
      title: lang === "id" ? "Lapisan Infrastruktur & Colocation" : "Infrastructure & Colocation Layer",
      sub:
        lang === "id"
          ? "LAN/Wi-Fi, Security, Hardware, Cloud VPS & Rack Colocation"
          : "LAN/Wi-Fi, Security, Hardware, Cloud VPS & Rack Colocation",
      nodes: ["Proxmox/VPS", "Network Sec", "Data Center"],
      metric: "SLA · CORE",
    },
  ];

  const SelectedIcon = layers[activeLayer].icon;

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
          <ShadcnBadge variant="brand">3D ARCH</ShadcnBadge>
          <span className="truncate font-mono text-[11px] font-medium uppercase tracking-wider text-foreground/75">
            {contextHeader[context][lang]}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "perspective", label: { id: "Perspektif 3D", en: "3D Depth" } },
              { id: "stack", label: { id: "Tumpukan", en: "Stacked" } },
              { id: "blueprint", label: { id: "Blueprint", en: "Blueprint" } },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setViewMode(mode.id)}
              className={cn(
                "min-h-[34px] rounded border px-2.5 py-1 font-mono text-[11px] transition-colors",
                viewMode === mode.id
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-hairline bg-background text-foreground/65 hover:text-foreground"
              )}
            >
              {mode.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Crisp Multi-Plane 3D Engineering Architecture Stage */}
        <div
          style={{ perspective: 1200 }}
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10] p-4 sm:p-7 lg:col-span-7"
        >
          {/* Subtle Architectural Grid & Ambient Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(229,255,93,0.09),transparent_65%)]"
          />

          <motion.div
            animate={{
              rotateX: viewMode === "perspective" ? 8 : viewMode === "stack" ? 4 : 0,
              rotateY: viewMode === "perspective" ? -7 : viewMode === "stack" ? 0 : 0,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative z-10 w-full max-w-[490px]"
          >
            {layers.map((layer, idx) => {
              const isActive = activeLayer === idx;
              const LayerIcon = layer.icon;
              return (
                <React.Fragment key={layer.code}>
                  <motion.button
                    type="button"
                    onClick={() => setActiveLayer(idx)}
                    whileHover={{ translateZ: 18, scale: 1.01 }}
                    animate={{
                      translateZ: isActive ? 22 : (2 - idx) * (viewMode === "perspective" ? 8 : 2),
                      x: viewMode === "perspective" ? (idx - 1) * -6 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 24 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className={cn(
                      "group relative flex w-full cursor-pointer flex-col gap-2.5 rounded-xl border p-3.5 sm:p-4 text-left transition-colors",
                      isActive
                        ? "border-brand/80 bg-[#1a1a1d] text-white shadow-[0_18px_36px_-14px_rgba(229,255,93,0.28)]"
                        : "border-white/12 bg-[#141416]/95 text-white/80 hover:border-white/30 hover:bg-[#19191c]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold",
                            isActive
                              ? "bg-brand text-brand-foreground"
                              : "bg-white/10 text-white"
                          )}
                        >
                          {layer.code}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                              {layer.badge}
                            </span>
                          </div>
                          <p className="truncate text-xs sm:text-sm font-medium text-white">
                            {layer.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden rounded border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white/65 sm:inline">
                          {layer.metric}
                        </span>
                        <span
                          className={cn(
                            "flex size-7 items-center justify-center rounded-md border",
                            isActive
                              ? "border-brand/40 bg-brand/15 text-brand"
                              : "border-white/10 bg-white/5 text-white/55"
                          )}
                        >
                          <LayerIcon className="size-3.5" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {layer.nodes.map((n) => (
                          <span
                            key={n}
                            className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/70"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                      <span className="arch-pulse-node size-2 rounded-full bg-brand" />
                    </div>
                  </motion.button>

                  {/* Animated Signal Bus Connector between Layers */}
                  {idx < layers.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="relative mx-auto flex h-7 w-full items-center justify-center"
                    >
                      <div className="h-full w-px bg-gradient-to-b from-white/25 via-brand/40 to-white/25" />
                      <span className="arch-signal-packet absolute top-0 size-1.5 rounded-full bg-brand shadow-[0_0_8px_#e5ff5d]" />
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </motion.div>
        </div>

        {/* Active Layer Inspector */}
        <div className="flex min-w-0 flex-col justify-between space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-hairline bg-background p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded bg-[#111111] text-brand">
                  <SelectedIcon className="size-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-foreground/60">
                  LAYER {layers[activeLayer].code}
                </span>
              </div>
              <Box className="size-4 text-foreground/40" />
            </div>

            <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-foreground">
              {layers[activeLayer].title}
            </h3>
            <p className="mt-1.5 text-sm leading-[1.5] text-foreground/70">
              {layers[activeLayer].sub}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-hairline pt-3">
              {layers[activeLayer].nodes.map((node) => (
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

          <p className="font-mono text-[11px] text-foreground/55">
            {lang === "id"
              ? "Klik lapisan 3D di sebelah kiri untuk menginspeksi arsitektur tiap tingkat."
              : "Click any 3D layer plane to inspect each architectural tier."}
          </p>
        </div>
      </div>
    </div>
  );
}
