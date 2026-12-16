import { connection } from "next/server";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";
import Link from "next/link";

export const instant = false;
export async function generateMetadata() { return getCmsMetadata("products/sponsors-collabs"); }

export default async function SponsorProductsPage() {
  await connection();
  const products = await db.product.findMany({ where: { source: "SPONSOR_COLLAB", status: "PUBLISHED", visible: true, noIndex: false }, orderBy: [{ featured: "desc" }, { position: "asc" }] });
  return <main><PageHero slug="products/sponsors-collabs" kicker="Sponsors & Collaborations" /><section className="section">{products.length ? <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>{products.map((product) => <Link className="element-card" href={`/products/${product.slug}`} key={product.id}><div className="element-top"><span>{product.category ?? "Product"}</span><span>{product.partnerName ?? "Partner product"}</span></div><h2>{product.name}</h2><p>{product.summary ?? product.tagline}</p></Link>)}</div> : <p className="public-content-empty">No partner products are published at the moment.</p>}</section></main>;
}
