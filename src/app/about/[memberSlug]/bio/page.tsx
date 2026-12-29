import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRight } from "lucide-react";
import { db } from "@/lib/db";

type Params = Promise<{ memberSlug: string }>;
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({ where: { slug: memberSlug } });
  return member?.published ? { title: `${member.name} — Biography`, description: member.shortBiography ?? member.biography ?? undefined } : { robots: { index: false, follow: false } };
}

export default async function MemberBioPage({ params }: { params: Params }) {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({
    where: { slug: memberSlug },
    include: {
      experiences: { where: { visible: true }, orderBy: { position: "asc" } },
      educations: { where: { visible: true }, orderBy: { position: "asc" } },
      certifications: { where: { visible: true }, orderBy: { position: "asc" } },
      milestones: { where: { visible: true }, orderBy: { position: "asc" } },
      values: { where: { visible: true }, orderBy: { position: "asc" } },
    },
  });
  if (!member?.published || !member.profileVisibility) notFound();
  return (
    <main>
      <section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">{member.role}</p><h1>{member.name} — Biography</h1><p>{member.shortBiography ?? member.biography}</p><Link className="button button-primary" href={`/about/${member.slug}/portfolio`}>View portfolio <ArrowRight size={16} /></Link></div></section>
      {member.biography ? <section className="section-light"><div className="section-light-inner member-bio-copy"><div className="section-kicker">ABOUT</div><p>{member.biography}</p></div></section> : null}
      {member.experiences.length ? <section className="section"><div className="section-kicker">JOURNEY</div><div className="section-heading"><h2>Professional experience</h2></div><div className="member-timeline">{member.experiences.map((item) => <article key={item.id}><div><b>{item.current ? "Present" : item.endDate?.getFullYear() ?? ""}</b></div><h3>{item.role}</h3><p>{item.organization}{item.location ? ` · ${item.location}` : ""}</p>{item.description ? <p>{item.description}</p> : null}</article>)}</div></section> : null}
      <div className="section member-bio-columns">
        {member.educations.length ? <section><div className="section-kicker">EDUCATION</div>{member.educations.map((item) => <article className="member-list-card" key={item.id}><h3>{item.qualification}</h3><p>{item.institution}</p>{item.period ? <span>{item.period}</span> : null}{item.details ? <p>{item.details}</p> : null}</article>)}</section> : null}
        {member.certifications.length ? <section><div className="section-kicker">CERTIFICATIONS</div>{member.certifications.map((item) => <article className="member-list-card" key={item.id}><h3>{item.name}</h3><p>{item.issuer}</p>{item.credentialUrl ? <a href={item.credentialUrl} target="_blank" rel="noreferrer">View credential</a> : null}</article>)}</section> : null}
      </div>
      {member.values.length ? <section className="section-light"><div className="section-light-inner"><div className="section-kicker">VALUES</div><div className="member-expertise-grid">{member.values.map((item) => <article key={item.id}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section> : null}
    </main>
  );
}
