import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Kebijakan Privasi",
  description:
    "Transparansi pengelolaan data pada website publik DSKR Teknologi Indonesia tanpa pelacakan iklan pihak ketiga.",
  path: "/kebijakan-privasi/",
});

export default function KebijakanPrivasiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
