import type { MetadataRoute } from "next";
import { SERVICES, SITE_INFO } from "@/data/site";

export const dynamic = "force-static";

const BASE = SITE_INFO.contact.website.replace(/\/$/, "");

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/layanan/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/portofolio/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/tentang/", priority: 0.7, changeFrequency: "yearly" },
  { path: "/faq/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/kontak/", priority: 0.8, changeFrequency: "yearly" },
  { path: "/kebijakan-privasi/", priority: 0.3, changeFrequency: "yearly" },
];

/**
 * Sitemap is generated at build time so every release stamps a real
 * `<lastmod>` instead of leaving crawlers to guess freshness.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const serviceRoutes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] =
    SERVICES.map((service) => ({
      path: `/layanan/${service.slug}/`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    }));

  return [...STATIC_ROUTES, ...serviceRoutes].map((route) => ({
    url: `${BASE}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
