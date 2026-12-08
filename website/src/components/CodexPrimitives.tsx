"use client";

import React, { useEffect, useRef } from "react";

export function KineticText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const chars = Array.from(text);
  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`} aria-label={text}>
      <span aria-hidden="true" className="flex">
        {chars.map((ch, idx) => (
          <span
            key={idx}
            style={{ transitionDelay: `${Math.min(idx * 18, 220)}ms` }}
            className="inline-block whitespace-pre transition-transform duration-200 ease-out group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex">
        {chars.map((ch, idx) => (
          <span
            key={idx}
            style={{ transitionDelay: `${Math.min(idx * 18, 220)}ms` }}
            className="inline-block translate-y-full whitespace-pre transition-transform duration-200 ease-out group-hover:translate-y-0 motion-reduce:hidden"
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </span>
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
        <span className="reveal-line block text-foreground/50" style={{ ["--reveal-i" as string]: 1 }}>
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
          <span key={idx} className="flex shrink-0 items-center gap-3">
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
