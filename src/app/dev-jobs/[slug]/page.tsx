import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";

export const instant = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const job = await db.job.findUnique({ where: { slug } });
  if (!job || job.status === "DRAFT" || job.status === "ARCHIVED") return { title: "Job" };
  return { title: job.seoTitle ?? job.title, description: job.seoDescription ?? job.summary ?? undefined };
}

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const job = await db.job.findUnique({ where: { slug } });
  if (!job || job.status === "DRAFT" || job.status === "ARCHIVED") notFound();
  const expired = job.applicationDeadline ? job.applicationDeadline.getTime() < new Date().getTime() : false;
  const open = job.status === "OPEN" && !expired;
  return <main><section className="page-hero"><div className="page-hero-inner"><div className="eyebrow">{job.department ?? "Dev Team"} · {open ? "Open position" : "Closed position"}</div><h1>{job.title}</h1><p>{job.summary}</p></div></section><section className="section"><div className="project-tags"><span>{job.location ?? "Location flexible"}</span>{job.employmentType ? <span>{job.employmentType}</span> : null}{job.workplaceType ? <span>{job.workplaceType}</span> : null}{job.experienceLevel ? <span>{job.experienceLevel}</span> : null}</div>{job.description ? <article><span className="section-kicker">The role</span><p>{job.description}</p></article> : null}{job.responsibilities.length ? <div className="project-outcomes"><h2>Responsibilities</h2><ul className="rich-list">{job.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{job.requirements.length ? <div className="project-outcomes"><h2>Requirements</h2><ul className="rich-list">{job.requirements.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{job.preferredQualifications.length ? <div className="project-outcomes"><h2>Preferred qualifications</h2><ul className="rich-list">{job.preferredQualifications.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{job.skills.length ? <div className="project-tags">{job.skills.map((item) => <span key={item}>{item}</span>)}</div> : null}{job.benefits.length ? <div className="project-outcomes"><h2>Benefits</h2><ul className="rich-list">{job.benefits.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{job.salaryRange ? <p><b>Salary:</b> {job.salaryRange}</p> : null}{job.applicationDeadline ? <p><b>Application deadline:</b> {job.applicationDeadline.toLocaleDateString()}</p> : null}{job.applicationInstructions ? <p>{job.applicationInstructions}</p> : null}{open ? job.applicationUrl ? <a className="button button-primary" href={job.applicationUrl} target="_blank" rel="noreferrer">Apply for this role <ArrowUpRight size={15} /></a> : job.applicationEmail ? <a className="button button-primary" href={`mailto:${job.applicationEmail}`}>Apply by email <ArrowUpRight size={15} /></a> : null : <p className="public-content-empty">This vacancy is closed and is no longer accepting applications.</p>}</section></main>;
}
