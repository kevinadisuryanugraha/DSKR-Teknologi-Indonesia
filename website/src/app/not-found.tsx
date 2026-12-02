"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/components/Providers";
import { ArchStack3D, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer } from "@/components/ScrollParallax";

export default function NotFoundPage() {
  const { lang } = useApp();
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-28">
      <SpatialCard3D maxTilt={4} className="w-full max-w-[640px] rounded-2xl">
        <div className="rounded-2xl border border-hairline bg-card px-6 py-12 text-center">
          <span className="rounded bg-brand px-2.5 py-1 font-mono text-xs font-bold text-brand-foreground">
            404
          </span>
          <h1 className="mt-5 text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-5xl">
            {lang === "id" ? "Halaman tidak ditemukan." : "Page not found."}
          </h1>
          <p className="mx-auto mt-3 max-w-[440px] text-sm text-foreground/70">
            {lang === "id"
              ? "Tautan yang Anda buka mungkin telah berpindah atau tidak tersedia."
              : "The link you followed may have moved or does not exist."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link prefetch={false}
              href="/"
              className="rounded-md bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground"
            >
              {lang === "id" ? "Kembali ke Beranda" : "Back to Home"}
            </Link>
            <Link prefetch={false}
              href="/layanan/"
              className="rounded-md border border-hairline bg-background px-5 py-2.5 text-xs font-medium text-foreground hover:bg-accent"
            >
              {lang === "id" ? "Lihat Layanan" : "View Services"}
            </Link>
          </div>
        </div>
      </SpatialCard3D>
      <div className="mt-8 w-full max-w-[820px]">
        <ParallaxLayer range={12}>
          <ArchStack3D context="not-found" />
        </ParallaxLayer>
      </div>
    </div>
  );
}
