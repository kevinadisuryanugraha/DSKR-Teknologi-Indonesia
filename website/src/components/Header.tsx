"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Download, Menu, Moon, Sun, X } from "lucide-react";
import { SERVICES, SITE_INFO } from "@/data/site";
import { useApp } from "./Providers";
import { KineticText } from "./CodexPrimitives";

export function Header() {
  const { lang, toggleLang, theme, toggleTheme, canInstall, promptInstall } = useApp();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const t = {
    services: lang === "id" ? "Layanan" : "Services",
    portfolio: lang === "id" ? "Portofolio" : "Portfolio",
    about: lang === "id" ? "Tentang" : "About",
    faq: "FAQ",
    cta: lang === "id" ? "Konsultasi Proyek" : "Book Consultation",
    allServices: lang === "id" ? "Lihat semua 7 kategori layanan" : "Explore all 7 service categories",
    allServicesSub:
      lang === "id"
        ? "Satu ekosistem IT untuk Pendidikan, UMKM, dan Filantropi."
        : "One integrated IT ecosystem for Education, MSMEs, and Nonprofits.",
  };

  return (
    <header className="[--nav-gutter:calc((100%-min(100%-24px,1280px))/2)] pointer-events-none fixed inset-x-0 top-0 z-50 text-foreground print:hidden">
      <div className="mx-auto flex w-[calc(100%-16px)] max-w-[1280px] items-start justify-between gap-2 sm:w-[calc(100%-24px)]">
        {/* Left Floating Brand Pill */}
        <Link
          prefetch={false}
          href="/"
          className="pointer-events-auto flex h-12 shrink-0 items-center gap-2 rounded-b-lg border-x border-b border-hairline bg-[#f4f7fc]/95 px-2.5 backdrop-blur-md transition-colors hover:bg-white sm:px-3.5 dark:bg-[#111d33]/95 dark:hover:bg-[#172744]"
          aria-label="DSKR Teknologi Indonesia"
        >
          <img
            src={theme === "dark" ? "/logo/dskr-logo-dark.png" : "/logo/dskr-logo-light.png"}
            alt="DSKR Teknologi Indonesia"
            className="h-5 w-auto object-contain sm:h-6"
          />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.08em] text-foreground/50 sm:inline">
            ID/2026
          </span>
        </Link>

        {/* Right Floating Pill Navigation */}
        <div
          className="pointer-events-auto relative shrink-0"
          onMouseLeave={() => setMenuOpen(false)}
        >
          <nav
            aria-label="Primary Navigation"
            className={`relative flex items-center gap-1 border-x border-b border-hairline bg-[#f4f7fc]/95 p-1.5 backdrop-blur-md dark:bg-[#111d33]/95 ${
              menuOpen ? "rounded-none" : "rounded-b-lg"
            }`}
          >
            {/* Desktop Services Mega-Trigger */}
            <div className="hidden lg:block">
              <button
                type="button"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                onMouseEnter={() => setMenuOpen(true)}
                className="group relative flex h-9 items-center gap-1.5 overflow-hidden rounded px-3 text-xs font-medium tracking-[-0.24px] text-foreground/90 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
              >
                <KineticText text={t.services} />
                <ChevronDown
                  className={`size-3.5 transition-transform duration-200 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Desktop Primary Links */}
            <div className="hidden items-center gap-0.5 lg:flex">
              <Link
                prefetch={false}
                href="/portofolio/"
                className="group relative flex h-9 items-center overflow-hidden rounded px-3 text-xs font-medium tracking-[-0.24px] text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
              >
                <KineticText text={t.portfolio} />
              </Link>
              <Link
                prefetch={false}
                href="/tentang/"
                className="group relative flex h-9 items-center overflow-hidden rounded px-3 text-xs font-medium tracking-[-0.24px] text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
              >
                <KineticText text={t.about} />
              </Link>
              <Link
                prefetch={false}
                href="/faq/"
                className="group relative flex h-9 items-center overflow-hidden rounded px-3 text-xs font-medium tracking-[-0.24px] text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
              >
                <KineticText text={t.faq} />
              </Link>
            </div>

            {/* Language & Theme Controls */}
            <div className="mx-1 hidden h-4 w-px bg-hairline sm:block" />

            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "id" ? "Switch language to English" : "Ganti bahasa ke Indonesia"}
              className="flex h-9 min-w-[44px] items-center justify-center gap-1 rounded px-2 font-mono text-[11px] font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
            >
              <span
                className={
                  lang === "id"
                    ? "font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4"
                    : "text-foreground/45"
                }
              >
                ID
              </span>
              <span className="text-foreground/30">/</span>
              <span
                className={
                  lang === "en"
                    ? "font-semibold text-foreground underline decoration-brand decoration-2 underline-offset-4"
                    : "text-foreground/45"
                }
              >
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex size-9 items-center justify-center rounded text-foreground/75 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>

            {/* Primary Codex CTA Pill */}
            <Link
              prefetch={false}
              href="/kontak/"
              className="group relative hidden h-9 items-center gap-2 overflow-hidden rounded bg-primary px-3.5 text-xs font-medium tracking-[-0.24px] text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <span className="size-1.5 rounded-full bg-brand" />
              <KineticText text={t.cta} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex size-9 items-center justify-center rounded text-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </nav>

          {/* Desktop Codex Mega-Menu */}
          <div
            data-open={menuOpen ? "true" : "false"}
            className="products-menu absolute right-0 top-full z-50 w-[min(92vw,560px)] rounded-b-lg border border-t-0 border-hairline bg-[#f4f7fc] p-2 shadow-[0_24px_48px_-12px_rgba(1,32,72,0.18)] dark:bg-[#111d33] dark:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)]"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {SERVICES.map((srv) => (
                <Link
                  key={srv.slug}
                  prefetch={false}
                  href={`/layanan/${srv.slug}/`}
                  className="group/item block rounded bg-[#f4f7fc] px-3 py-2.5 outline-none transition-colors duration-200 hover:bg-white dark:bg-[#111d33] dark:hover:bg-[#172744]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-foreground/45">{srv.num}</span>
                    <ArrowUpRight className="size-3.5 text-foreground/30 transition-transform group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-foreground" />
                  </div>
                  <p className="mt-1 text-sm font-medium tracking-[-0.02em] text-foreground">
                    {srv.title[lang]}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-[1.35] text-foreground/60">
                    {srv.tagline[lang]}
                  </p>
                </Link>
              ))}
              <Link
                prefetch={false}
                href="/layanan/"
                className="group/item flex flex-col justify-between rounded bg-[#012048] px-3 py-2.5 text-white transition-colors hover:bg-[#0b2a5c] dark:bg-[#172744] dark:hover:bg-[#1f355c]"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded bg-brand px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-brand-foreground">
                  {SITE_INFO.shortBrand}
                </span>
                <div className="mt-2">
                  <p className="text-sm font-medium">{t.allServices}</p>
                  <p className="mt-0.5 text-xs text-white/65">{t.allServicesSub}</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Full Drawer */}
      {mobileOpen ? (
        <div className="pointer-events-auto mx-auto mt-1.5 max-h-[calc(100dvh-140px)] w-[calc(100%-16px)] max-w-[1280px] overflow-y-auto overscroll-contain rounded-xl border border-hairline bg-background p-4 shadow-2xl sm:w-[calc(100%-24px)] lg:hidden">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-foreground/45">
                {t.services}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {SERVICES.map((srv) => (
                  <Link
                    key={srv.slug}
                    prefetch={false}
                    href={`/layanan/${srv.slug}/`}
                    className="flex min-h-[44px] items-center justify-between gap-2 rounded-md border border-hairline bg-card px-3 py-2.5 text-sm font-medium"
                  >
                    <span className="truncate">
                      <span className="mr-2 font-mono text-xs text-foreground/45">{srv.num}</span>
                      {srv.title[lang]}
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-foreground/40" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-hairline pt-3">
              <Link
                prefetch={false}
                href="/layanan/"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-hairline px-3 py-2 text-sm font-medium"
              >
                {t.services}
              </Link>
              <Link
                prefetch={false}
                href="/portofolio/"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-hairline px-3 py-2 text-sm font-medium"
              >
                {t.portfolio}
              </Link>
              <Link
                prefetch={false}
                href="/tentang/"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-hairline px-3 py-2 text-sm font-medium"
              >
                {t.about}
              </Link>
              <Link
                prefetch={false}
                href="/faq/"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-hairline px-3 py-2 text-sm font-medium"
              >
                {t.faq}
              </Link>
            </div>

            {canInstall ? (
              <button
                type="button"
                onClick={promptInstall}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-hairline bg-card px-4 text-xs font-medium text-foreground"
              >
                <Download className="size-3.5 text-foreground/70" />
                {lang === "id" ? "Pasang Aplikasi PWA" : "Install PWA App"}
              </button>
            ) : null}

            <Link
              prefetch={false}
              href="/kontak/"
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-sm font-medium text-primary-foreground"
            >
              <span className="size-1.5 rounded-full bg-brand" />
              {t.cta}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
