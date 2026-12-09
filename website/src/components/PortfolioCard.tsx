"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Maximize2, ShieldCheck, X } from "lucide-react";
import type { Lang, PortfolioProject } from "@/data/site";
import { SpatialCard3D } from "./Arch3D";

const CATEGORY_CONTEXT: Record<
  PortfolioProject["category"],
  { sektorParam: string; layananParam: string; focus: { id: string; en: string } }
> = {
  edtech: {
    sektorParam: "edu",
    layananParam: "custom-system-development,it-training-development",
    focus: {
      id: "Arsitektur portal akademik, evaluasi daring, manajemen santri, dan produktivitas pendidik.",
      en: "Academic portal architecture, online assessments, boarding management, and educator productivity.",
    },
  },
  enterprise: {
    sektorParam: "umkm",
    layananParam: "custom-system-development,ai-integration-api",
    focus: {
      id: "Sistem operasional terpusat untuk SDM, inventaris aset, monitoring IoT, dan alur administrasi.",
      en: "Centralized operational workflows for HRIS, asset inventory, IoT telemetry, and daily admin.",
    },
  },
  business: {
    sektorParam: "umkm",
    layananParam: "custom-system-development,domain-hosting",
    focus: {
      id: "Kehadiran digital resmi yang kredibel, cepat dimuat, dan dioptimalkan untuk konversi bisnis.",
      en: "Credible commercial web presence tuned for fast load times and customer trust.",
    },
  },
  philanthropy: {
    sektorParam: "philanthropy",
    layananParam: "custom-system-development,domain-hosting",
    focus: {
      id: "Portal penghimpunan dana, manajemen program sosial, dan transparansi informasi publik.",
      en: "Fundraising portals, social program management, and transparent public reporting.",
    },
  },
  emerging: {
    sektorParam: "umkm",
    layananParam: "ai-integration-api,custom-system-development",
    focus: {
      id: "Eksplorasi antarmuka AI Agent, keamanan modern, dan komputasi terdistribusi.",
      en: "Modern AI agent interfaces, post-quantum security UX, and real-time analytics.",
    },
  },
};

/**
 * Displays a single founder portfolio project with its framed live webpage
 * screenshot, interactive Lightbox preview modal, and direct live link.
 */
export function PortfolioCard({
  project,
  lang,
}: {
  project: PortfolioProject;
  lang: Lang;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openDialog = () => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const FOCUSABLE =
      'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      openerRef.current?.focus?.();
    };
  }, [open]);

  const ctx = CATEGORY_CONTEXT[project.category];
  const consultHref = `/kontak/?sektor=${ctx.sektorParam}&layanan=${ctx.layananParam}`;

  return (
    <>
      <SpatialCard3D maxTilt={4} className="h-full rounded-xl">
        <article className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-background transition-all duration-300 hover:border-foreground/25 hover:bg-card">
          <div>
            {/* Browser Frame + Clickable Preview Button */}
            <div className="border-b border-hairline bg-card/80">
              <div className="flex items-center justify-between gap-2 border-b border-hairline px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
                    <span className="size-1.5 rounded-full bg-foreground/25" />
                    <span className="size-1.5 rounded-full bg-foreground/20" />
                    <span className="size-1.5 rounded-full bg-foreground/15" />
                  </span>
                  <span className="truncate font-mono text-[10px] text-foreground/65">
                    {project.domain}
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded border border-hairline bg-background px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-foreground/65">
                  <span className="size-1.5 rounded-full bg-brand ring-1 ring-foreground/20" />
                  LIVE
                </span>
              </div>

              <button
                type="button"
                onClick={openDialog}
                aria-label={
                  lang === "id"
                    ? `Perbesar preview ${project.name}`
                    : `Inspect preview of ${project.name}`
                }
                className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-muted text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.domain}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-[#012048]/90 px-2 py-1 font-mono text-[10px] font-medium text-white opacity-90 backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <Maximize2 className="size-3 text-[#93C5FD]" />
                  {lang === "id" ? "Perbesar" : "Preview"}
                </span>
              </button>
            </div>

            {/* Card Content */}
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-xs font-semibold text-foreground/65">
                    #{project.id}
                  </span>
                  <span className="rounded border border-hairline bg-card px-2 py-0.5 font-mono text-[10px] uppercase text-foreground/70">
                    {project.categoryLabel[lang]}
                  </span>
                  {project.contributor ? (
                    <span className="rounded bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                      {lang === "id" ? "Kontributor" : "Contributor"}
                    </span>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={openDialog}
                  aria-label={
                    lang === "id" ? `Detail ${project.name}` : `Details for ${project.name}`
                  }
                  className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-foreground/65 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <Maximize2 className="size-3.5" />
                </button>
              </div>

              <h3 className="mt-3 text-base font-medium tracking-[-0.02em] text-foreground sm:text-lg">
                {project.name}
              </h3>
              <p className="mt-1.5 font-manrope text-xs leading-[1.5] text-foreground/70 sm:text-sm">
                {project.summary[lang]}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between gap-2 border-t border-hairline bg-card/40 px-4 py-3 font-mono text-[11px] text-foreground/65 sm:px-5">
            <span className="flex min-w-0 items-center gap-1.5 truncate">
              <Globe className="size-3 shrink-0 text-foreground/65" />
              <span className="truncate">{project.domain}</span>
            </span>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 py-1 font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4 hover:opacity-80"
            >
              {lang === "id" ? "Kunjungi Langsung" : "Open Live Site"}
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        </article>
      </SpatialCard3D>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`portfolio-modal-title-${project.id}`}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
              onClick={() => setOpen(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[92dvh] w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-hairline bg-background text-foreground shadow-2xl"
              >
                {/* Modal Top Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-hairline bg-card px-4 py-3 sm:px-6">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="rounded bg-brand px-2 py-0.5 font-mono text-[11px] font-bold text-brand-foreground">
                      #{project.id}
                    </span>
                    <span className="truncate font-mono text-xs text-foreground/70">
                      {project.domain}
                    </span>
                    {project.contributor ? (
                      <span className="rounded border border-hairline bg-background px-2 py-0.5 font-mono text-[10px] uppercase text-foreground/75">
                        {lang === "id" ? "Peran Kontributor" : "Contributor"}
                      </span>
                    ) : null}
                  </div>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={lang === "id" ? "Tutup preview" : "Close preview"}
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-hairline bg-background text-foreground hover:bg-accent"
                  >
                    <X className="size-4" />
                  </button>
                </div>

                {/* Scrollable Body */}
                <div className="overflow-y-auto p-4 sm:p-6">
                  <div className="overflow-hidden rounded-xl border border-hairline bg-muted">
                    <img
                      src={project.image}
                      alt={`${project.name} — ${project.domain}`}
                      className="max-h-[52vh] w-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-foreground/65">
                        {project.categoryLabel[lang]}
                      </span>
                      <h2
                        id={`portfolio-modal-title-${project.id}`}
                        className="mt-1 text-xl font-medium tracking-[-0.03em] text-foreground sm:text-2xl"
                      >
                        {project.name}
                      </h2>
                      <p className="mt-2 text-sm leading-[1.55] text-foreground/80">
                        {project.summary[lang]}
                      </p>
                      <p className="mt-3 text-xs leading-[1.5] text-foreground/65">
                        <strong className="text-foreground">
                          {lang === "id" ? "Fokus Solusi: " : "Solution Focus: "}
                        </strong>
                        {ctx.focus[lang]}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-hairline bg-card p-4 sm:col-span-5">
                      <div className="flex items-start gap-2 text-xs leading-[1.45] text-foreground/70">
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" />
                        <span>
                          {lang === "id"
                            ? "Rekam jejak profesional para pendiri DSKR yang dapat diuji langsung melalui tautan produksi."
                            : "Verified founder track record accessible via the live production site."}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-col gap-2">
                        <Link
                          prefetch={false}
                          href={consultHref}
                          onClick={() => setOpen(false)}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90"
                        >
                          <span>
                            {lang === "id"
                              ? "Konsultasikan Sistem Serupa"
                              : "Scope a Comparable System"}
                          </span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-hairline bg-background px-4 text-xs font-medium text-foreground hover:bg-accent"
                        >
                          <span>
                            {lang === "id" ? "Kunjungi Situs Langsung" : "Open Live Website"}
                          </span>
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
