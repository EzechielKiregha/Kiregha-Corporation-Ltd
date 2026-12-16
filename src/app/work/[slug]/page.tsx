import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import { db } from "@/lib/db";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const project = await db.project.findFirst({ where: { slug, status: "PUBLISHED", noIndex: false } });
  if (!project) return { title: "Project" };
  return {
    title: project.seoTitle ?? project.name,
    description: project.seoDescription ?? project.summary,
    alternates: project.projectUrl ? { canonical: project.projectUrl } : undefined,
    openGraph: { images: project.ogImage ? [project.ogImage] : project.images },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const project = await db.project.findFirst({
    where: { slug, status: "PUBLISHED", noIndex: false },
    include: { tags: true },
  });
  if (!project) notFound();

  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <Link href="/work" className="element-link"><ArrowLeft size={14} /> All work</Link>
          <div className="eyebrow" style={{ marginTop: 32 }}>{project.industry ?? "Case study"}</div>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          {project.period ? <p>{project.period}</p> : null}
          {project.role ? <p>My role: {project.role}</p> : null}
          {project.lifecycleStatus ? <p>Project status: {project.lifecycleStatus.replaceAll("_", " ").toLowerCase()}</p> : null}
          {project.client ? <p>Client: {project.client}</p> : null}
        </div>
      </section>
      <section className="section">
        <div className="project-detail-grid">
          {project.challenge ? <article><span className="section-kicker">The challenge</span><p>{project.challenge}</p></article> : null}
          {project.solution ? <article><span className="section-kicker">The solution</span><p>{project.solution}</p></article> : null}
          {project.implementation ? <article><span className="section-kicker">Implementation</span><p>{project.implementation}</p></article> : null}
        </div>
        {project.context ? <div className="project-outcomes"><h2>Project context</h2><p>{project.context}</p></div> : null}
        {project.responsibilities.length ? <div className="project-outcomes"><h2>My contribution</h2><ul className="rich-list">{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}
        {project.completedWork.length ? <div className="project-outcomes"><h2>Completed work</h2><ul className="rich-list">{project.completedWork.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}
        {project.remainingWork.length ? <div className="project-outcomes"><h2>Work remaining</h2><ul className="rich-list">{project.remainingWork.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}
        {project.architecture ? <div className="project-outcomes"><h2>Behind the build</h2><p>{project.architecture}</p></div> : null}
        {project.outcomes.length ? <div className="project-outcomes"><h2>Outcomes</h2><ul className="rich-list">{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}
        <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}{project.tags.map((tag) => <span key={tag.id}>{tag.name}</span>)}</div>
        {project.projectUrl ? <a className="button button-primary" href={project.projectUrl} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={15} /></a> : null}
      </section>
    </main>
  );
}
