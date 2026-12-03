import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Konsultasi Proyek & Penyusun Brief PDF",
  description:
    "Petakan kebutuhan sistem, infrastruktur, hardware, atau AI organisasi Anda dan cetak ringkasan brief PDF A4 siap rapat atau kirim via WhatsApp/Email.",
  path: "/kontak/",
});

export default function KontakLayout({ children }: { children: React.ReactNode }) {
  return children;
}
