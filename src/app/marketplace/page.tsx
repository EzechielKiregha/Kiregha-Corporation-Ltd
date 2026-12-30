import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { PublicCardCover } from "@/components/public/public-card-cover";

export const metadata: Metadata = { title: "Service Marketplace", description: "Professional services organized by Kiregha Corp's periodic-element disciplines." };
export const instant = false;

function priceLabel(offer: { currency: string; pricingMode: string; priceAmount: unknown; minimumPrice: unknown; maximumPrice: unknown }) {
  const amount = (value: unknown) => value ? Number(value).toLocaleString("en-US", { maximumFractionDigits: 2 }) : null;
  if (offer.pricingMode === "FIXED") return `${offer.currency} ${amount(offer.priceAmount)}`;
  if (offer.pricingMode === "STARTING_AT") return `Starting at ${offer.currency} ${amount(offer.minimumPrice)}`;
  if (offer.pricingMode === "RANGE") return `${offer.currency} ${amount(offer.minimumPrice)} – ${amount(offer.maximumPrice)}`;
  return "Request a quotation";
}

export default async function MarketplacePage({ searchParams }: { searchParams: Promise<{ q?: string; element?: string; category?: string; negotiable?: string; quote?: string; featured?: string; min?: string; max?: string }> }) {
  await connection();
  const settings = await db.siteSettings.findFirst();
  if (!settings?.marketplaceEnable) return <main><section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">SERVICE MARKETPLACE</p><h1>Marketplace</h1><p>The marketplace is temporarily unavailable.</p></div></section></main>;
  const params = await searchParams;
  const element = params.element ? await db.elementService.findUnique({ where: { slug: params.element } }) : null;
  const offers = await db.serviceOffer.findMany({
    where: {
      status: "PUBLISHED",
      visible: true,
      ...(params.q ? { OR: [{ title: { contains: params.q, mode: "insensitive" } }, { shortDescription: { contains: params.q, mode: "insensitive" } }] } : {}),
      ...(element ? { elementServiceId: element.id } : {}),
      ...(params.category ? { category: params.category } : {}),
      ...(params.negotiable ? { negotiability: params.negotiable === "true" ? "NEGOTIABLE" : "NON_NEGOTIABLE" } : {}),
      ...(params.quote ? { pricingMode: "REQUEST_QUOTE" } : {}),
      ...(params.featured ? { featured: true } : {}),
      ...(params.min ? { OR: [{ priceAmount: { gte: Number(params.min) } }, { minimumPrice: { gte: Number(params.min) } }] } : {}),
      ...(params.max ? { OR: [{ priceAmount: { lte: Number(params.max) } }, { maximumPrice: { lte: Number(params.max) } }] } : {}),
    },
    include: { elementService: true },
    orderBy: [{ featured: "desc" }, { position: "asc" }, { title: "asc" }],
  });
  const elements = await db.elementService.findMany({ where: { status: "PUBLISHED", visible: true }, orderBy: { position: "asc" } });
  const categories = await db.serviceOffer.findMany({ where: { status: "PUBLISHED", visible: true, category: { not: null } }, select: { category: true }, distinct: ["category"] });

  return (
    <main>
      <section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">PROFESSIONAL SERVICES · PERIODIC ELEMENTS</p><h1>Service marketplace</h1><p>Focused offers shaped by clear disciplines, transparent terms and direct consultation.</p></div></section>
      <section className="marketplace-section">
        <form className="marketplace-filters" method="get">
          <label><span>Search</span><input name="q" defaultValue={params.q} placeholder="What do you need?" /></label>
          <label><span>Element</span><select name="element" defaultValue={params.element}><option value="">All elements</option>{elements.map((item) => <option value={item.slug} key={item.id}>{item.symbol} · {item.elementName}</option>)}</select></label>
          <label><span>Category</span><select name="category" defaultValue={params.category}><option value="">All categories</option>{categories.map((item) => item.category ? <option value={item.category} key={item.category}>{item.category}</option> : null)}</select></label>
          <label><span>Negotiability</span><select name="negotiable" defaultValue={params.negotiable}><option value="">Any</option><option value="true">Negotiable</option><option value="false">Non-negotiable</option></select></label>
          <label><span>Minimum price</span><input name="min" type="number" min="0" step="0.01" defaultValue={params.min} /></label>
          <label><span>Maximum price</span><input name="max" type="number" min="0" step="0.01" defaultValue={params.max} /></label>
          <label className="marketplace-check"><input name="quote" type="checkbox" defaultChecked={Boolean(params.quote)} value="true" /><span>Request quotation</span></label>
          <label className="marketplace-check"><input name="featured" type="checkbox" defaultChecked={Boolean(params.featured)} value="true" /><span>Featured only</span></label>
          <button className="button button-primary" type="submit">Apply filters</button>
        </form>
        <div className="marketplace-results"><span>{offers.length} matching offer{offers.length === 1 ? "" : "s"}</span><Link href="/marketplace">Clear filters</Link></div>
        {offers.length ? <div className="marketplace-grid">{offers.map((offer) => <Link className="marketplace-card" style={{ "--accent": offer.elementService.accent ?? "#1682DB" } as React.CSSProperties} href={`/marketplace/${offer.slug}`} key={offer.id}>
          <PublicCardCover src={offer.coverImage ?? offer.gallery[0]} alt={`${offer.title} cover`} />
          <div className="marketplace-card-top"><span>{offer.elementService.atomicNumber}</span><span>{offer.elementService.category}</span></div>
          <div className="marketplace-element-symbol">{offer.elementService.symbol}</div>
          <p className="marketplace-service-name">{offer.elementService.title}</p>
          <h2>{offer.title}</h2><p>{offer.shortDescription}</p>
          <div className="marketplace-card-bottom"><div><b>{priceLabel(offer)}</b><span>{offer.negotiability === "NEGOTIABLE" ? "Negotiable" : "Non-negotiable"}</span></div><span>View details →</span></div>
        </Link>)}</div> : <div className="gallery-empty"><h2>No offers match these filters</h2><p>Clear a filter or try another search.</p></div>}
      </section>
    </main>
  );
}
