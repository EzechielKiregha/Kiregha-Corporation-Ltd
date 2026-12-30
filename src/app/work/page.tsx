import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";
import { PublicCardCover } from "@/components/public/public-card-cover";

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
          <div className="elements-grid public-card-grid">
            {projects.map((project) => (
              <Link href={`/work/${project.slug}`} className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.id}>
                <PublicCardCover src={project.coverImageUrl ?? project.gallery[0] ?? project.images[0]} alt={`${project.name} cover`} />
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
            <div className="work-empty-mark" aria-hidden="true"><span /></div>
            <div>
              <span className="section-kicker">Selected work</span>
              <h2>Our next case study may be yours.</h2>
              <p>We publish verified project outcomes only after approval. In the meantime, tell us what you are building and we will explore the right approach.</p>
              <Link href="/contact" className="button button-primary">Discuss a project <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
