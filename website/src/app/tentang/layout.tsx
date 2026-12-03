import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Profil Perusahaan, Visi-Misi & 4 Pendiri",
  description:
    "Mengenal DSKR Teknologi Indonesia: visi, misi, 3 nilai inti, 5 keunggulan operasional, dan empat pendiri spesialis di sektor Pendidikan, UMKM, dan Filantropi.",
  path: "/tentang/",
});

export default function TentangLayout({ children }: { children: React.ReactNode }) {
  return children;
}
