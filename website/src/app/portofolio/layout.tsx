import React from "react";
import { PORTFOLIO_PROJECTS, SITE_INFO } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portofolio 27 Karya Produksi",
  description:
    "Rekam jejak profesional 27 situs, portal pendidikan, aplikasi HRIS/operasional, UMKM, filantropi, serta AI & Web3 oleh para pendiri DSKR.",
  path: "/portofolio/",
});

export default function PortofolioLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Portofolio — ${SITE_INFO.brand}`,
    numberOfItems: PORTFOLIO_PROJECTS.length,
    url: `${SITE_INFO.contact.website}/portofolio/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
