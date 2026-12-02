"use client";

import React from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Lang, PortfolioProject } from "@/data/site";
import { SpatialCard3D } from "./Arch3D";

/**
 * Displays a single founder portfolio project with its framed live webpage
 * screenshot, category metadata, optional contributor badge, and external link.
 */
export function PortfolioCard({
  project,
  lang,
}: {
  project: PortfolioProject;
  lang: Lang;
}) {
  return (
    <SpatialCard3D maxTilt={4} className="h-full rounded-xl">
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-hairline bg-background transition-all duration-300 hover:border-foreground/25 hover:bg-card"
      >
        <div>
          {/* Mini Browser Chrome + Real Captured Webpage Preview */}
          <div className="border-b border-hairline bg-card/80">
            <div className="flex items-center justify-between gap-2 border-b border-hairline px-3 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
                  <span className="size-1.5 rounded-full bg-foreground/25" />
                  <span className="size-1.5 rounded-full bg-foreground/20" />
                  <span className="size-1.5 rounded-full bg-foreground/15" />
                </span>
                <span className="truncate font-mono text-[10px] text-foreground/60">
                  {project.domain}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-background px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-foreground/65 border border-hairline">
                <span className="size-1.5 rounded-full bg-brand ring-1 ring-foreground/20" />
                LIVE
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
              <img
                src={project.image}
                alt={`${project.name} — ${project.domain}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/15 to-transparent"
              />
            </div>
          </div>

          {/* Card Content */}
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-xs font-semibold text-foreground/45">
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
              <ArrowUpRight className="size-4 shrink-0 text-foreground/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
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
        <div className="flex items-center justify-between gap-2 border-t border-hairline bg-card/40 px-4 py-3 font-mono text-[11px] text-foreground/60 sm:px-5">
          <span className="flex min-w-0 items-center gap-1.5 truncate">
            <Globe className="size-3 shrink-0 text-foreground/45" />
            <span className="truncate">{project.domain}</span>
          </span>
          <span className="shrink-0 font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4">
            {lang === "id" ? "Kunjungi Langsung" : "Open Live Site"}
          </span>
        </div>
      </a>
    </SpatialCard3D>
  );
}
