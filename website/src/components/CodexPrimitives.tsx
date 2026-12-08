"use client";

import React, { useEffect, useRef } from "react";

/**
 * Roll-over hover label. The DOM holds a single intact string, so the text stays
 * selectable, copyable and indexable; the second visual copy is a CSS pseudo
 * element and never enters the text content.
 */
export function KineticText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block max-w-full overflow-hidden align-bottom leading-[1.25] ${className}`}
    >
      <span data-text={text} className="kinetic-roll block whitespace-pre">
        {text}
      </span>
    </span>
  );
}

/**
 * Browser-chrome frame around a real, live production screenshot.
 * No stock photography: only shipped client UI, labelled with what it actually is.
 */
export function ProofFrame({
  src,
  alt,
  url,
  status,
  caption,
  className = "",
  priority = false,
  aspect = "16 / 9",
}: {
  src: string;
  alt: string;
  url: string;
  status?: string;
  caption?: string;
  className?: string;
  priority?: boolean;
  aspect?: string;
}) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-hairline bg-background ${className}`}>
      <div className="flex items-center gap-2 border-b border-hairline bg-card px-3 py-2">
        <span aria-hidden="true" className="flex gap-1">
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-[3px] border border-hairline bg-background px-2 py-0.5 font-mono text-[10px] text-foreground/70">
          {url}
        </span>
        {status ? (
          <span className="flex shrink-0 items-center gap-1 rounded-[2px] bg-brand px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-brand-foreground">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-foreground/70" />
            {status}
          </span>
        ) : null}
      </div>
      <div className="relative overflow-hidden bg-card">
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="w-full object-cover object-top"
          style={{ aspectRatio: aspect }}
        />
      </div>
      {caption ? (
        <figcaption className="border-t border-hairline bg-background px-3 py-2 text-left font-mono text-[11px] leading-snug text-foreground/70">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function SectionHeader({
  line1,
  line2,
  description,
  className = "",
}: {
  line1: string;
  line2: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-6 px-4 sm:px-5 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      <h2 className="min-w-0 max-w-[660px] text-[2rem] font-medium leading-none tracking-[-0.04em] sm:text-5xl sm:leading-[92%] lg:text-[3.5rem]">
        <span className="reveal-line block text-foreground/90" style={{ ["--reveal-i" as string]: 0 }}>
          {line1}
        </span>
        <span className="reveal-line block text-foreground/65" style={{ ["--reveal-i" as string]: 1 }}>
          {line2}
        </span>
      </h2>
      {description ? (
        <p className="reveal-body min-w-0 max-w-[400px] shrink-0 text-base leading-[1.45] tracking-[-0.02em] text-foreground/80">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function EndpointPixelGrid({ seed = 0 }: { seed?: number }) {
  const cells = Array.from({ length: 22 * 9 }, (_, i) => {
    const row = Math.floor(i / 22);
    const col = i % 22;
    const active = ((col * 7 + row * 13 + seed * 5) % 11) < 5 && row > 1;
    const rank = (col + row + seed) % 14;
    return { active, rank };
  });

  return (
    <>
      <div aria-hidden="true" className="endpoint-art">
        {cells.map((c, idx) => (
          <span
            key={idx}
            style={{ ["--rank" as string]: c.rank }}
            className={c.active ? "opacity-100" : "opacity-0"}
          />
        ))}
      </div>
      <span aria-hidden="true" className="endpoint-scrim" />
    </>
  );
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, w, h);

      const cell = 18;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const cx = w * 0.5;
      const cy = h * 0.48;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cell;
          const y = r * cell;
          const dx = (x - cx) / (w * 0.55);
          const dy = (y - cy) / (h * 0.55);
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 1.05) continue;

          const wave = Math.sin(dist * 7 - time * 1.1 + (c % 5) * 0.35) * 0.5 + 0.5;
          const fade = Math.max(0, 1 - dist);

          if (wave > 0.84 && fade > 0.25) {
            ctx.fillStyle = isDark
              ? `rgba(217, 43, 51, ${(fade * 0.24).toFixed(3)})`
              : `rgba(183, 28, 35, ${(fade * 0.16).toFixed(3)})`;
          } else {
            ctx.fillStyle = isDark
              ? `rgba(147, 197, 253, ${(fade * wave * 0.055).toFixed(3)})`
              : `rgba(1, 32, 72, ${(fade * wave * 0.042).toFixed(3)})`;
          }
          ctx.fillRect(x + 2, y + 2, 10, 10);
        }
      }

      if (!prefersReduced) {
        time += 0.018;
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 block size-full opacity-95"
    />
  );
}

export function MarqueeBanner({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className="flex h-[88px] items-center overflow-hidden border-y border-hairline bg-background">
      <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-14 pr-14 will-change-transform motion-reduce:animate-none">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            aria-hidden={idx >= items.length ? "true" : undefined}
            className="flex shrink-0 items-center gap-3"
          >
            <span className="flex size-5 shrink-0 items-center justify-center rounded-[4px] bg-[#012048] dark:bg-[#172744]">
              <span className="size-2 rounded-[1px] bg-brand" />
            </span>
            <span className="whitespace-nowrap text-sm leading-[1.4] tracking-[-0.28px] text-foreground">
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Per-service visual. Real shipped screenshots where one exists; a declarative
 * blueprint (SVG) where the service is infrastructure and no honest photo exists.
 * Never stock photography — a diagram is labelled as a diagram.
 */
const SERVICE_SHOTS: Record<string, { src: string; label: string; labelEn: string }> = {
  "custom-system-development": {
    src: "/images/showcase-edtech.webp",
    label: "Antarmuka produksi · portal sekolah",
    labelEn: "Production UI · school portal",
  },
  "it-training-development": {
    src: "/images/showcase-school.webp",
    label: "Modul pelatihan · portal sekolah",
    labelEn: "Training module · school portal",
  },
  "domain-hosting": {
    src: "/images/showcase-business.webp",
    label: "Domain aktif · portal bisnis",
    labelEn: "Live domain · business portal",
  },
  "ai-integration-api": {
    src: "/images/showcase-ai.webp",
    label: "Telemetri AI produksi",
    labelEn: "Production AI telemetry",
  },
};

type BlueprintKind = "network" | "rack" | "colo";

const SERVICE_BLUEPRINTS: Record<string, { kind: BlueprintKind; note: string; noteEn: string }> = {
  "it-infrastructure": { kind: "network", note: "Diagram topologi, bukan foto", noteEn: "Topology diagram, not a photo" },
  "hardware-procurement": { kind: "rack", note: "Skema rak terkirim, bukan foto", noteEn: "Shipped rack layout, not a photo" },
  "server-colocation": { kind: "colo", note: "Denah kabinet, bukan foto", noteEn: "Cabinet floor plan, not a photo" },
};

function BlueprintSvg({ kind }: { kind: BlueprintKind }) {
  const line = "currentColor";
  return (
    <svg
      viewBox="0 0 320 180"
      aria-hidden="true"
      focusable="false"
      className="h-full w-full text-foreground/65"
      fill="none"
      strokeLinecap="round"
    >
      {kind === "network" ? (
        <g stroke={line} strokeWidth="1">
          <rect x="128" y="14" width="64" height="26" rx="3" />
          <path d="M144 27h32" strokeDasharray="3 3" />
          <rect x="136" y="64" width="48" height="24" rx="3" />
          <path d="M160 40v24" />
          <rect x="24" y="118" width="56" height="28" rx="3" />
          <rect x="132" y="118" width="56" height="28" rx="3" />
          <rect x="240" y="118" width="56" height="28" rx="3" />
          <path d="M160 88v14M160 102H52v16M160 102h108v16M160 102v16" />
          <circle cx="160" cy="102" r="3" fill="#e5ff5d" stroke="#e5ff5d" />
        </g>
      ) : null}

      {kind === "rack" ? (
        <g stroke={line} strokeWidth="1">
          <rect x="104" y="12" width="112" height="156" rx="4" />
          {[28, 56, 84, 112, 140].map((y) => (
            <g key={y}>
              <rect x="112" y={y} width="96" height="20" rx="2" />
              <path d={`M120 ${y + 10}h10`} />
              <path d={`M${196} ${y + 10}h6`} stroke="#e5ff5d" strokeWidth="2" />
            </g>
          ))}
        </g>
      ) : null}

      {kind === "colo" ? (
        <g stroke={line} strokeWidth="1">
          {[24, 130, 236].map((x) => (
            <g key={x}>
              <rect x={x} y="52" width="60" height="76" rx="3" />
              {[62, 78, 94, 110].map((y) => (
                <path key={y} d={`M${x + 8} ${y}h44`} strokeDasharray="2 4" />
              ))}
            </g>
          ))}
          <path d="M84 90h46M190 90h46" strokeDasharray="4 4" />
          <circle cx="89" cy="90" r="2.5" fill="#e5ff5d" stroke="#e5ff5d" />
          <circle cx="195" cy="90" r="2.5" fill="#e5ff5d" stroke="#e5ff5d" />
        </g>
      ) : null}
    </svg>
  );
}

export function ServiceVisual({
  slug,
  lang = "id",
  className = "",
}: {
  slug: string;
  lang?: "id" | "en";
  className?: string;
}) {
  const shot = SERVICE_SHOTS[slug];
  const blueprint = SERVICE_BLUEPRINTS[slug];

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-hairline bg-card ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        {shot ? (
          <img
            src={shot.src}
            alt={lang === "id" ? shot.label : shot.labelEn}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <div className="bg-dash-grid-subtle flex size-full items-center justify-center p-4">
            {blueprint ? <BlueprintSvg kind={blueprint.kind} /> : null}
          </div>
        )}
      </div>
      <p className="truncate border-t border-hairline bg-background px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground/70">
        {shot
          ? lang === "id"
            ? shot.label
            : shot.labelEn
          : blueprint
            ? lang === "id"
              ? blueprint.note
              : blueprint.noteEn
            : ""}
      </p>
    </div>
  );
}
