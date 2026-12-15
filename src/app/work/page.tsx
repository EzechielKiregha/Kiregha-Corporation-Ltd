import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("work");
}

export default async function WorkPage() {
  await connection();
  const projects = await db.project.findMany({
    where: { status: "PUBLISHED", noIndex: false },
    include: { tags: true },
    orderBy: [{ featured: "desc" }, { position: "asc" }],
  });

  return (
    <main>
      <PageHero slug="work" kicker="Selected work" />
      <section className="section">
        {projects.length ? (
          <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {projects.map((project) => (
              <Link href={`/work/${project.slug}`} className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.id}>
                <div className="element-top"><span>{project.industry ?? "Project"}</span><span>{project.featured ? "Featured" : "Case study"}</span></div>
                <h2 className="project-card-title">{project.name}</h2>
                <p>{project.summary}</p>
                <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <span className="element-link">Read case study <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="work-empty">
            <span className="section-kicker">Our work is taking shape</span>
            <h2>Case studies will appear here after they are approved for publication.</h2>
            <p>We never publish client details or project outcomes without approval.</p>
          </div>
        )}
      </section>
    </main>
  );
}
