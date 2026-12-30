import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { PublicCardCover } from "@/components/public/public-card-cover";

type Params = Promise<{ memberSlug: string }>;
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({ where: { slug: memberSlug } });
  return member?.published ? { title: `${member.name} — Portfolio` } : { robots: { index: false, follow: false } };
}

export default async function MemberPortfolioPage({ params }: { params: Params }) {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({
    where: { slug: memberSlug },
    include: {
      projects: { where: { visible: true }, include: { project: true }, orderBy: { position: "asc" } },
      books: { where: { visible: true }, include: { book: true }, orderBy: { position: "asc" } },
      services: { where: { visible: true }, include: { element: true }, orderBy: { position: "asc" } },
      milestones: { where: { visible: true }, orderBy: { position: "asc" } },
    },
  });
  if (!member?.published || !member.profileVisibility) notFound();
  const projects = member.projects.filter(({ project }) => project.status === "PUBLISHED" && !project.noIndex);
  return (
    <main>
      <section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">{member.role}</p><h1>{member.name} — Portfolio</h1><p>{member.heroSubtitle ?? "Selected work and professional contributions."}</p></div></section>
      {projects.length ? <section className="section"><div className="section-kicker">MY WORK</div><div className="section-heading"><h2>Projects</h2></div><div className="elements-grid public-card-grid">{projects.map(({ project, contributionRole, contributionDescription }) => <Link className="element-card" href={`/work/${project.slug}`} key={project.id}><PublicCardCover src={project.coverImageUrl ?? project.gallery[0] ?? project.images[0]} alt={`${project.name} cover`} /><div className="element-top"><span>{contributionRole ?? project.role ?? "Contributor"}</span><span>{project.industry}</span></div><h3>{project.name}</h3><p>{contributionDescription ?? project.summary}</p></Link>)}</div></section> : <section className="section"><p className="public-content-empty">Verified public projects will appear here.</p></section>}
      {member.services.length ? <section className="section-light"><div className="section-light-inner"><div className="section-kicker">SERVICES</div><div className="member-expertise-grid">{member.services.filter(({ element }) => element.status === "PUBLISHED" && element.visible).map(({ element, contribution }) => <article key={element.id}><span>{element.symbol} · {element.atomicNumber}</span><h3>{element.title}</h3><p>{contribution ?? element.shortDescription}</p></article>)}</div></div></section> : null}
      {member.books.length ? <section className="section"><div className="section-kicker">BOOKS</div><div className="section-heading"><h2>Reading and writing</h2></div><div className="member-expertise-grid">{member.books.map(({ book, relationshipType, note }) => <article key={`${book.id}-${relationshipType}`}><span>{relationshipType}</span><h3>{book.title}</h3>{book.author ? <p>{book.author}</p> : null}{note ? <p>{note}</p> : null}{book.linkUrl ? <a href={book.linkUrl} target="_blank" rel="noreferrer">View book</a> : null}</article>)}</div></section> : null}
      {member.milestones.length ? <section className="section-light member-milestones-section"><div className="section-light-inner"><div className="section-kicker">MILESTONES</div><div className="member-timeline">{member.milestones.map((item) => <article key={item.id}><div><b>{item.year}</b></div><h3>{item.title}</h3>{item.description ? <p>{item.description}</p> : null}</article>)}</div></div></section> : null}
    </main>
  );
}
