import Link from "next/link";
import { projects } from "@/lib/cms";

export const metadata = { title: "Work", description: "Selected Kiregha Corp work portfolio." };

export default function WorkPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Selected work</div>
          <h1>Projects with<br />purpose.</h1>
          <p>Our public portfolio is published only after scope, attribution and outcomes have been reviewed.</p>
        </div>
      </section>
      <section className="section">
        <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          {projects.map((project) => (
            <article className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.slug}>
              <div className="element-top"><span>{project.industry}</span><span>Draft · Not published</span></div>
              <div className="element-symbol" style={{ fontSize: 42 }}>{project.name}</div>
              <p>{project.summary}</p>
              <Link href="/contact" className="element-link">Discuss a related project ↗</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
