import type { MetadataRoute } from "next";
import { elements } from "@/lib/cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const publicRoutes = ["", "/elements", "/process", "/work", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...publicRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...elements.map((element) => ({
      url: `${base}/elements/${element.slug}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
