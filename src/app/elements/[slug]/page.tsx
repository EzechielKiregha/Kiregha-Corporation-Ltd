import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { db } from "@/lib/db";

export const instant = false;

export default async function ElementDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const element = await db.elementService.findFirst({
    where: { slug, status: "PUBLISHED", visible: true },
  });
  if (!element) notFound();

  return (
    <main className="section">
      <Link href="/elements" className="element-link" style={{ marginBottom: 36 }}><ArrowLeft size={14} /> All elements</Link>
      <div className="detail-layout">
        <div className="detail-visual" style={{ "--accent": element.accent } as React.CSSProperties}>
          <div className="detail-symbol">{element.symbol}</div>
        </div>
        <div>
          <div className="eyebrow">{element.atomicNumber} · {element.elementName}</div>
          <h1 style={{ margin: "20px 0", font: "650 clamp(44px,6vw,76px)/1 var(--font-display)", letterSpacing: "-.05em" }}>{element.title}</h1>
          <p style={{ color: "var(--muted)", fontSize: 18, lineHeight: 1.75 }}>{element.detailedDescription}</p>
          <div className="detail-meta">
            <div><span>Category</span><strong>{element.category}</strong></div>
            <div><span>Element</span><strong>{element.elementName}</strong></div>
          </div>
          <h2>Capabilities</h2>
          <ul className="rich-list">{element.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2>Deliverables</h2>
          <ul className="rich-list">{element.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2>Technologies</h2>
          <p style={{ color: "var(--muted)" }}>{element.technologies.join(" · ")}</p>
          <Link href="/contact" className="button button-primary" style={{ marginTop: 24 }}>Discuss this capability <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </main>
  );
}
