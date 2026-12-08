"use client";

import React from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/site";
import { useApp } from "./Providers";

export function Footer() {
  const { lang, setLang, theme, toggleTheme, canInstall, promptInstall } = useApp();

  const cols = {
    services: lang === "id" ? "Layanan" : "Services",
    sectors: lang === "id" ? "Sektor & Karya" : "Sectors & Work",
    company: lang === "id" ? "Perusahaan" : "Company",
    connect: lang === "id" ? "Kontak Resmi" : "Official Contact",
  };

  return (
    <footer className="bg-background pb-20 lg:pb-0 print:hidden">
      <div className="mx-auto w-[calc(100%-16px)] max-w-[1280px] border-x border-t border-hairline sm:w-[calc(100%-24px)]">
        <div className="flex flex-col gap-12 px-4 py-12 sm:px-5 sm:py-14 lg:flex-row lg:justify-between">
          {/* Left Brand Block */}
          <div className="max-w-[320px]">
            <Link prefetch={false} href="/" className="inline-flex items-center gap-3 text-foreground">
              <img
                src={theme === "dark" ? "/logo/dskr-logo-dark.png" : "/logo/dskr-logo-light.png"}
                alt={SITE_INFO.brand}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-[1.45] tracking-[-0.28px] text-foreground/60">
              {SITE_INFO.tagline[lang]} {SITE_INFO.subTagline[lang]}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`min-h-[36px] rounded border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                  lang === "id"
                    ? "border-foreground bg-foreground text-background"
                    : "border-hairline text-foreground/60 hover:text-foreground"
                }`}
              >
                Bahasa ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`min-h-[36px] rounded border px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                  lang === "en"
                    ? "border-foreground bg-foreground text-background"
                    : "border-hairline text-foreground/60 hover:text-foreground"
                }`}
              >
                English EN
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="min-h-[36px] rounded border border-hairline px-3 py-1 font-mono text-[11px] uppercase text-foreground/70 transition-colors hover:text-foreground"
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              {canInstall ? (
                <button
                  type="button"
                  onClick={promptInstall}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-hairline bg-brand px-3 py-1 font-mono text-[11px] font-semibold uppercase text-brand-foreground"
                >
                  <Download className="size-3" />
                  PWA
                </button>
              ) : null}
            </div>
          </div>

          {/* 4-Column Links Grid (Codex.io pattern) */}
          <div className="grid min-w-0 grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 lg:gap-10">
            <div className="min-w-0">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground/50">
                {cols.services}
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    prefetch={false}
                    href="/layanan/"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Semua Layanan" : "All Services"}
                  </Link>
                </li>
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      prefetch={false}
                      href={`/layanan/${s.slug}/`}
                      className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {s.shortTitle[lang]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground/50">
                {cols.sectors}
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    prefetch={false}
                    href="/portofolio/"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "27 Portofolio Pendiri" : "27 Founder Projects"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/#sectors"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Institusi Pendidikan" : "Educational Institutions"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/#sectors"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Pelaku UMKM" : "MSMEs"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/#sectors"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Lembaga Filantropi" : "Philanthropic Orgs"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground/50">
                {cols.company}
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    prefetch={false}
                    href="/tentang/"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Tentang Kami" : "About Us"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/#founders"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "4 Pendiri" : "4 Founders"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/#workflow"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Alur Kerja Sama" : "Collaboration Flow"}
                  </Link>
                </li>
                <li>
                  <Link
                    prefetch={false}
                    href="/faq/"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="text-xs font-medium uppercase leading-none tracking-[-0.24px] text-foreground/50">
                {cols.connect}
              </h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <Link
                    prefetch={false}
                    href="/kontak/"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {lang === "id" ? "Halaman Konsultasi" : "Consultation Page"}
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_INFO.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center text-sm tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {SITE_INFO.contact.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_INFO.contact.email}`}
                    className="inline-block min-h-[34px] max-w-full break-all py-1.5 text-sm leading-[1.35] tracking-[-0.28px] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {SITE_INFO.contact.email}
                  </a>
                </li>
                <li className="pt-1 text-xs leading-[1.45] text-foreground/50">
                  {SITE_INFO.contact.address[lang]}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline px-4 py-5 text-xs text-foreground/55 sm:flex-row sm:items-center sm:px-5">
          <div>
            <p>
              © 2026 {SITE_INFO.brand}.{" "}
              {lang === "id" ? "Seluruh hak cipta dilindungi." : "All rights reserved."}
            </p>
            <p className="mt-1 font-mono text-[10px] text-foreground/45">
              SK Kemenkumham AHU-A145473.AH.01.30.Tahun 2026 · NIB 0412260153192
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link prefetch={false} href="/portofolio/" className="inline-flex min-h-[32px] items-center transition-colors hover:text-foreground">
              {lang === "id" ? "Portofolio" : "Portfolio"}
            </Link>
            <span>•</span>
            <Link prefetch={false} href="/faq/" className="inline-flex min-h-[32px] items-center transition-colors hover:text-foreground">
              FAQ
            </Link>
            <span>•</span>
            <Link prefetch={false} href="/kebijakan-privasi/" className="inline-flex min-h-[32px] items-center transition-colors hover:text-foreground">
              {lang === "id" ? "Kebijakan Privasi" : "Privacy"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
