import type { MetadataRoute } from "next";
import { elements } from "@/lib/cms";
import { db } from "@/lib/db";
import { connection } from "next/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [members, offers, albums] = await Promise.all([
    db.teamMember.findMany({ where: { published: true, profileVisibility: true, noIndex: false, slug: { not: null } }, select: { slug: true, updatedAt: true } }).catch(() => []),
    db.serviceOffer.findMany({ where: { status: "PUBLISHED", visible: true, noIndex: false }, select: { slug: true, updatedAt: true } }).catch(() => []),
    db.galleryAlbum.findMany({ where: { status: "PUBLISHED", visible: true, noIndex: false }, select: { slug: true, updatedAt: true } }).catch(() => []),
  ]);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const publicRoutes = ["", "/elements", "/process", "/work", "/about", "/gallery", "/marketplace", "/contact", "/privacy", "/terms"];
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
    ...members.flatMap((member) => member.slug ? [
      { url: `${base}/about/${member.slug}`, lastModified: member.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 },
      { url: `${base}/about/${member.slug}/bio`, lastModified: member.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 },
      { url: `${base}/about/${member.slug}/portfolio`, lastModified: member.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 },
    ] : []),
    ...offers.map((offer) => ({ url: `${base}/marketplace/${offer.slug}`, lastModified: offer.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...albums.map((album) => ({ url: `${base}/gallery?album=${album.slug}`, lastModified: album.updatedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
