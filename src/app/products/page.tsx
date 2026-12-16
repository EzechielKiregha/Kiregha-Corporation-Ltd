import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() { return getCmsMetadata("products"); }

export default async function ProductsPage() {
  await connection();
  const [sponsored, owned] = await Promise.all([
    db.product.count({ where: { source: "SPONSOR_COLLAB", status: "PUBLISHED", visible: true } }),
    db.product.count({ where: { source: "KIREGHA", status: "PUBLISHED", visible: true } }),
  ]);
  return (
    <main>
      <PageHero slug="products" kicker="Products" />
      <section className="section">
        <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          <Link className="element-card" href="/products/sponsors-collabs">
            <div className="element-top"><span>Partners</span><span>{sponsored} listings</span></div>
            <h2>From Sponsors & Collaborations</h2>
            <p>Discover products and services offered by organizations we work with. Every listing clearly identifies its provider.</p>
            <span className="element-link">View products <ArrowUpRight size={13} /></span>
          </Link>
          <Link className="element-card" href="/products/from-us">
            <div className="element-top"><span>Kiregha Corp</span><span>{owned} listings</span></div>
            <h2>From Us</h2>
            <p>Explore digital products developed by Kiregha Corp, what they do and who they are designed to help.</p>
            <span className="element-link">View products <ArrowUpRight size={13} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
}
