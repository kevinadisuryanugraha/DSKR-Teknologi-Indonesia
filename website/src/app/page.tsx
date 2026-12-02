import React from "react";
import { HomeTopSections } from "@/components/HomeTopSections";
import { HomeBottomSections } from "@/components/HomeBottomSections";
import { SITE_INFO } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_INFO.brand,
    url: SITE_INFO.contact.website,
    description: SITE_INFO.subTagline.id,
    email: SITE_INFO.contact.email,
    telephone: SITE_INFO.contact.whatsappDisplay,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeTopSections />
      <HomeBottomSections />
    </>
  );
}
