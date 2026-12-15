import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { elements } from "@/lib/cms";

export const metadata = { title: "Elements", description: "Explore Kiregha Corp's engineering disciplines." };

export default function ElementsPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">The element architecture</div>
          <h1>Capabilities,<br />precisely composed.</h1>
          <p>Each discipline has a clear role. Combined, they form complete digital systems—from research and interface to infrastructure and long-term operation.</p>
        </div>
      </section>
      <section className="section">
        <div className="elements-grid">
          {elements.map((element) => (
            <Link href={`/elements/${element.slug}`} className="element-card" style={{ "--accent": element.accent } as React.CSSProperties} key={element.slug}>
              <div className="element-top"><span>{element.atomicNumber}</span><span>{element.category}</span></div>
              <div className="element-symbol">{element.symbol}</div>
              <div className="element-name">{element.elementName}</div>
              <h3>{element.title}</h3>
              <p>{element.shortDescription}</p>
              <span className="element-link">View element <ArrowUpRight size={13} /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
