"use client";

import React from "react";
import Link from "next/link";
import { SMART_SCHOOL_ECOSYSTEM } from "@/data/site";
import { useApp } from "./Providers";

/**
 * Shared DSKR Midnight Navy showcase card presenting the 4-pillar
 * Smart School Ecosystem concept alongside its development status note.
 */
export function SmartSchoolSpotlight({ className = "" }: { className?: string }) {
  const { lang } = useApp();

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl border border-hairline bg-[#08162E] p-6 text-white lg:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded bg-brand px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
              {SMART_SCHOOL_ECOSYSTEM.badge[lang]}
            </span>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
              {SMART_SCHOOL_ECOSYSTEM.title}{" "}
              <span className="text-white/65">— {SMART_SCHOOL_ECOSYSTEM.tagline}</span>
            </h3>
            <p className="mt-2 max-w-[740px] text-sm leading-[1.55] text-white/80">
              {SMART_SCHOOL_ECOSYSTEM.summary[lang]}
            </p>
          </div>
          <Link
            prefetch={false}
            href="/kontak/?sektor=edu&layanan=custom-system-development,it-training-development,it-infrastructure"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-white px-4 text-xs font-semibold text-[#012048] transition-colors hover:bg-brand hover:text-brand-foreground"
          >
            {lang === "id" ? "Diskusi Presentasi Sekolah →" : "Request School Briefing →"}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SMART_SCHOOL_ECOSYSTEM.pillars.map((pil) => (
            <div key={pil.num} className="rounded-xl border border-white/15 bg-[#0E2042] p-4">
              <span className="font-mono text-[10px] font-semibold text-[#93C5FD]">
                PILLAR {pil.num}
              </span>
              <p className="mt-1.5 text-sm font-medium text-white">{pil.title}</p>
              <p className="mt-1.5 text-xs leading-[1.45] text-white/75">{pil.desc[lang]}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 font-mono text-[11px] text-white/60">
          {SMART_SCHOOL_ECOSYSTEM.disclaimer[lang]}
        </p>
      </div>
    </div>
  );
}
