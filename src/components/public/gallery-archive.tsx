"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GalleryItem = { id: string; title: string; caption: string | null; altText: string; url: string; featured: boolean; capturedAt: string | null; category: string };

export function GalleryArchive({ categories, items, total }: { categories: { name: string; slug: string }[]; items: GalleryItem[]; total: number }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => current === null ? 0 : (current + 1) % items.length);
      if (event.key === "ArrowLeft") setActive((current) => current === null ? 0 : (current - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, items.length]);

  return (
    <section className="gallery-section">
      <div className="gallery-toolbar">
        <div className="gallery-filters">
          <Link href="/gallery" className={!categories.length ? "active" : ""}>All</Link>
          {categories.map((category) => <Link href={`/gallery?category=${encodeURIComponent(category.slug)}`} key={category.slug}>{category.name}</Link>)}
        </div>
        <span>{total} published image{total === 1 ? "" : "s"}</span>
      </div>
      {items.length ? (
        <div className="gallery-grid">
          {items.map((item, index) => (
            <button className="gallery-item" type="button" onClick={() => setActive(index)} key={item.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt={item.altText} loading="lazy" />
              <span><b>{item.title}</b>{item.featured ? <em>Featured</em> : null}</span>
            </button>
          ))}
        </div>
      ) : <div className="gallery-empty"><h2>No published photographs yet</h2><p>Approved and published gallery content will appear here.</p></div>}
      {active !== null ? (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={items[active].title}>
          <button className="gallery-lightbox-close" type="button" aria-label="Close gallery" onClick={() => setActive(null)}><X /></button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={items[active].url} alt={items[active].altText} />
          <div className="gallery-lightbox-caption"><b>{items[active].title}</b><p>{items[active].caption}</p><span>{items[active].category}{items[active].capturedAt ? ` · ${new Date(items[active].capturedAt).toLocaleDateString()}` : ""}</span></div>
          <button className="gallery-lightbox-prev" type="button" aria-label="Previous image" onClick={() => setActive((active - 1 + items.length) % items.length)}><ChevronLeft /></button>
          <button className="gallery-lightbox-next" type="button" aria-label="Next image" onClick={() => setActive((active + 1) % items.length)}><ChevronRight /></button>
        </div>
      ) : null}
    </section>
  );
}
