import React from "react";
import { SERVICES, SITE_INFO } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "7 Kategori Layanan IT Terpadu",
  description:
    "Pengembangan sistem custom, pelatihan IT & AI, infrastruktur jaringan, pengadaan hardware, domain & hosting, AI & API, serta colocation server dalam satu mitra.",
  path: "/layanan/",
});

export default function LayananLayout({ children }: { children: React.ReactNode }) {
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `Katalog Layanan — ${SITE_INFO.brand}`,
    itemListElement: SERVICES.map((srv, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: srv.title.id,
        description: srv.summary.id,
        url: `${SITE_INFO.contact.website}/layanan/${srv.slug}/`,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />
      {children}
    </>
  );
}
