"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Home, Layers, MessageSquare } from "lucide-react";
import { useApp } from "./Providers";

export function MobileDock() {
  const pathname = usePathname();
  const { lang } = useApp();

  const items = [
    {
      href: "/",
      label: lang === "id" ? "Beranda" : "Home",
      icon: Home,
      active: pathname === "/",
    },
    {
      href: "/layanan/",
      label: lang === "id" ? "Layanan" : "Services",
      icon: Layers,
      active: pathname.startsWith("/layanan"),
    },
    {
      href: "/portofolio/",
      label: lang === "id" ? "Karya" : "Works",
      icon: Briefcase,
      active: pathname.startsWith("/portofolio"),
    },
    {
      href: "/kontak/",
      label: lang === "id" ? "Konsultasi" : "Consult",
      icon: MessageSquare,
      active: pathname.startsWith("/kontak"),
      primary: true,
    },
  ];

  return (
    <nav
      aria-label={lang === "id" ? "Navigasi Cepat Mobile" : "Mobile Quick Dock"}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden print:hidden"
    >
      <div className="pointer-events-auto mx-auto grid max-w-[440px] grid-cols-4 gap-1 rounded-2xl border border-hairline bg-[#f4f7fc]/95 p-1.5 shadow-[0_14px_34px_-10px_rgba(1,32,72,0.22)] backdrop-blur-md dark:bg-[#111d33]/95 dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)]">
        {items.map(({ href, label, icon: Icon, active, primary }) => (
          <Link
            key={href}
            prefetch={false}
            href={href}
            className={`flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[11px] font-medium transition-colors ${
              primary
                ? "bg-primary text-primary-foreground"
                : active
                ? "bg-background text-foreground shadow-xs ring-1 ring-hairline"
                : "text-foreground/65 hover:bg-black/5 hover:text-foreground dark:hover:bg-white/5"
            }`}
          >
            <span className="relative flex items-center justify-center">
              <Icon className="size-4" />
              {primary ? (
                <span className="absolute -right-1.5 -top-0.5 size-1.5 rounded-full bg-brand" />
              ) : active ? (
                <span className="absolute -right-1.5 -top-0.5 size-1.5 rounded-full bg-brand ring-1 ring-foreground/20" />
              ) : null}
            </span>
            <span className="truncate leading-none">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
