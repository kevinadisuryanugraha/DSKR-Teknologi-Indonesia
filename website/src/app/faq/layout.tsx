import React from "react";
import { FAQ_ITEMS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pertanyaan Umum (FAQ)",
  description:
    "Klarifikasi seputar alur kerja sama 7 tahap, kepemilikan domain dan kode, pelatihan operator staf, dukungan pasca-rilis, serta transparansi portofolio pendiri DSKR.",
  path: "/faq/",
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q.id,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.id,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
