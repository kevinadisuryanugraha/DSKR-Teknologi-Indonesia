import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, SITE_INFO } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { ServiceDetailClient } from "./ServiceDetailClient";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return buildPageMetadata({
    title: `${service.num} · ${service.title.id}`,
    description: service.summary.id,
    path: `/layanan/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title.id,
    description: service.summary.id,
    provider: {
      "@type": "Organization",
      name: SITE_INFO.brand,
      url: SITE_INFO.contact.website,
    },
    areaServed: "ID",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetailClient service={service} />
    </>
  );
}
