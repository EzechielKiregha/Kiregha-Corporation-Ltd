import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";

export const instant = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const product = await db.product.findFirst({ where: { slug, status: "PUBLISHED", visible: true, noIndex: false } });
  return product ? { title: product.seoTitle ?? product.name, description: product.seoDescription ?? product.summary ?? product.tagline ?? undefined, openGraph: { images: product.ogImage ? [product.ogImage] : product.coverImageUrl ? [product.coverImageUrl] : undefined } } : { title: "Product" };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const product = await db.product.findFirst({ where: { slug, status: "PUBLISHED", visible: true, noIndex: false } });
  if (!product) notFound();
  return <main><section className="page-hero"><div className="page-hero-inner"><div className="eyebrow">{product.category ?? "Product"} · {product.source === "KIREGHA" ? "From Kiregha Corp" : "Sponsor or collaboration"}</div><h1>{product.name}</h1><p>{product.tagline ?? product.summary}</p></div></section><section className="section"><div className="project-detail-grid">{product.description ? <article><span className="section-kicker">About</span><p>{product.description}</p></article> : null}{product.targetAudience ? <article><span className="section-kicker">Designed for</span><p>{product.targetAudience}</p></article> : null}</div>{product.source === "SPONSOR_COLLAB" ? <article><span className="section-kicker">Provider</span><p>{product.partnerName}{product.relationshipLabel ? ` — ${product.relationshipLabel}` : ""}</p>{product.partnerWebsite ? <a href={product.partnerWebsite} target="_blank" rel="noreferrer">{product.partnerWebsite}</a> : null}</article> : null}{product.features.length ? <div className="project-outcomes"><h2>Features</h2><ul className="rich-list">{product.features.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{product.benefits.length ? <div className="project-outcomes"><h2>Benefits</h2><ul className="rich-list">{product.benefits.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{product.technologies.length ? <div className="project-tags">{product.technologies.map((item) => <span key={item}>{item}</span>)}</div> : null}{product.ctaUrl ? <a className="button button-primary" href={product.ctaUrl} target="_blank" rel="noreferrer">{product.ctaLabel ?? "Visit product"} <ArrowUpRight size={15} /></a> : product.productUrl ? <a className="button button-primary" href={product.productUrl} target="_blank" rel="noreferrer">Visit product <ArrowUpRight size={15} /></a> : null}{product.demoUrl ? <a className="button button-secondary" href={product.demoUrl} target="_blank" rel="noreferrer">View demo <ArrowUpRight size={15} /></a> : null}</section></main>;
}
