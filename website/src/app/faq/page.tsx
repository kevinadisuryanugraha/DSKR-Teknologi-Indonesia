"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";
import { useApp } from "@/components/Providers";
import { ArchStack3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";

export default function FaqPage() {
  const { lang } = useApp();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-16">
      <div className="px-4 pb-10 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
          FAQ
        </span>
        <h1 className="mt-5 max-w-[780px] text-[clamp(2.2rem,4.5vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-foreground">
          {lang === "id" ? "Pertanyaan yang sering diajukan." : "Frequently asked questions."}
        </h1>
        <p className="mt-4 max-w-[600px] text-base leading-[1.55] text-foreground/75">
          {lang === "id"
            ? "Jawaban jujur seputar alur kerja sama, cakupan layanan, kepemilikan portofolio, serta dukungan pasca-rilis."
            : "Clear answers on collaboration workflow, service scope, portfolio attribution, and continuous support."}
        </p>
      </div>

      <div className="divide-y divide-hairline border-y border-hairline">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className="bg-background">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-6 text-left transition-colors hover:bg-card sm:px-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-foreground/45">0{idx + 1}</span>
                  <span className="text-lg font-medium tracking-[-0.02em] text-foreground">
                    {item.q[lang]}
                  </span>
                </div>
                <span className="flex size-7 shrink-0 items-center justify-center rounded border border-hairline text-foreground/70">
                  {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden border-t border-hairline bg-card/60"
                  >
                    <div className="px-5 py-5 pl-12 text-sm leading-[1.6] text-foreground/80 sm:px-8 sm:pl-16">
                      {item.a[lang]}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="px-4 pt-12 sm:px-6 lg:px-8">
        <ParallaxLayer range={14}>
          <ParallaxSectionReveal>
            <ArchStack3D context="faq" />
          </ParallaxSectionReveal>
        </ParallaxLayer>
      </div>

      <div className="px-6 pt-12 text-center">
        <Link prefetch={false}
          href="/kontak/"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          <span className="size-1.5 rounded-full bg-brand" />
          {lang === "id" ? "Masih Ada Pertanyaan? Konsultasi Gratis" : "Still Have Questions? Let's Talk"}
        </Link>
      </div>
    </div>
  );
}
