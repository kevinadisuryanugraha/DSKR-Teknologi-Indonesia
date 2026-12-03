import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

/**
 * Builds consistent per-route Metadata (title, description, canonical, OpenGraph)
 * for static export routes while avoiding duplicated boilerplate across layouts.
 */
export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} — ${SITE_INFO.brand}`;
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      images: ["/og-dskr.png"],
      type: "website",
    },
  };
}
