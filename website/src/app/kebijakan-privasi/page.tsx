"use client";

import React from "react";
import { SITE_INFO } from "@/data/site";
import { useApp } from "@/components/Providers";
import { ArchStack3D, SpatialCard3D } from "@/components/Arch3D";
import { ParallaxLayer, ParallaxSectionReveal } from "@/components/ScrollParallax";

export default function KebijakanPrivasiPage() {
  const { lang } = useApp();

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6">
        <SpatialCard3D maxTilt={3} className="rounded-2xl">
          <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
            <span className="rounded bg-brand px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground">
              {lang === "id" ? "KEBIJAKAN PRIVASI" : "PRIVACY POLICY"}
            </span>
            <h1 className="mt-5 text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
              {lang === "id"
                ? "Transparansi data pada website publik DSKR."
                : "Data transparency on DSKR's public website."}
            </h1>
            <div className="mt-8 space-y-6 border-t border-hairline pt-8 text-sm leading-[1.7] text-foreground/80">
              <p>
                {lang === "id"
                  ? `${SITE_INFO.brand} menghormati privasi pengunjung. Situs statis ini tidak menjalankan skrip pelacakan iklan pihak ketiga dan tidak menyimpan data pribadi pengunjung di server.`
                  : `${SITE_INFO.brand} respects visitor privacy. This static site runs zero third-party ad trackers and stores no personal visitor data on a backend server.`}
              </p>
              <p>
                {lang === "id"
                  ? "Preferensi tampilan (mode terang/gelap dan pilihan bahasa ID/EN) hanya disimpan di penyimpanan lokal peramban (localStorage) pada perangkat Anda sendiri."
                  : "Display preferences (light/dark mode and ID/EN language selection) are saved solely in your browser's localStorage."}
              </p>
              <p>
                {lang === "id"
                  ? "Ringkasan konsultasi yang Anda susun di halaman Kontak diproses langsung di peramban Anda untuk disalin atau diteruskan lewat WhatsApp/Email pilihan Anda."
                  : "Consultation briefs drafted on the Contact page remain in your browser until you copy or dispatch them via your chosen WhatsApp or email client."}
              </p>
            </div>
          </div>
        </SpatialCard3D>

        <div className="mt-8">
          <ParallaxLayer range={12}>
            <ParallaxSectionReveal>
              <ArchStack3D context="privacy" />
            </ParallaxSectionReveal>
          </ParallaxLayer>
        </div>
      </div>
    </div>
  );
}
