import type { Metadata } from "next";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { GalleryArchive } from "@/components/public/gallery-archive";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual archive of Kiregha Corp events, projects and professional activities.",
};
export const instant = false;

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  await connection();
  const settings = await db.siteSettings.findFirst();
  if (!settings?.galleryEnable) return <main><section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">VISUAL ARCHIVE</p><h1>Gallery</h1><p>The gallery is temporarily unavailable.</p></div></section></main>;
  const params = await searchParams;
  const [categories, albums] = await Promise.all([
    db.galleryCategory.findMany({ where: { enabled: true }, orderBy: { position: "asc" } }),
    db.galleryAlbum.findMany({
      where: {
        status: "PUBLISHED",
        visible: true,
        ...(params.category ? { category: { slug: params.category } } : {}),
      },
      include: { category: true, coverMediaAsset: true, items: { where: { published: true, consentConfirmed: true, rightsConfirmed: true }, include: { mediaAsset: true }, orderBy: { position: "asc" } } },
      orderBy: [{ featured: "desc" }, { position: "asc" }, { date: "desc" }],
    }),
  ]);
  const items = albums.flatMap((album) => album.items.map((item) => ({
    id: item.id,
    title: item.title ?? album.title,
    caption: item.caption,
    altText: item.altText ?? item.title ?? album.title,
    url: item.mediaAsset.url,
    featured: item.featured,
    capturedAt: item.capturedAt?.toISOString() ?? album.date?.toISOString() ?? null,
    category: item.categoryId ? "Gallery" : album.category?.name ?? "Other",
  }))).filter((item) => !params.q || `${item.title} ${item.caption ?? ""} ${item.category}`.toLowerCase().includes(params.q.toLowerCase()));

  return (
    <main>
      <section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">KIREGHA CORP · VISUAL ARCHIVE</p><h1>Gallery</h1><p>Company events, projects and approved professional memories.</p></div></section>
      <GalleryArchive categories={categories.map((category) => ({ name: category.name, slug: category.slug }))} items={items} total={items.length} />
    </main>
  );
}
