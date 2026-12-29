import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";

type Params = Promise<{ memberSlug: string }>;
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({ where: { slug: memberSlug } });
  return member?.published ? { title: `Contact ${member.name}`, robots: { index: false, follow: false } } : { robots: { index: false, follow: false } };
}

export default async function MemberContactPage({ params }: { params: Params }) {
  await connection();
  const { memberSlug } = await params;
  const [member, settings] = await Promise.all([
    db.teamMember.findUnique({ where: { slug: memberSlug }, include: { channels: { where: { public: true }, orderBy: { position: "asc" } }, links: { where: { visible: true }, orderBy: { position: "asc" } } } }),
    db.siteSettings.findFirst(),
  ]);
  if (!member?.published || !member.profileVisibility) notFound();
  const email = settings?.companyEmail ?? settings?.contactEmail;
  return (
    <main>
      <section className="page-hero"><div className="page-hero-inner"><p className="eyebrow">COLLABORATION</p><h1>Contact {member.name}</h1><p>{settings?.contactInstructions ?? "Use an official channel below to begin a professional conversation."}</p></div></section>
      <section className="section"><div className="member-expertise-grid">
        {email ? <article><span>EMAIL</span><h3>Send an email</h3><a href={`mailto:${email}?subject=${encodeURIComponent(`Professional enquiry for ${member.name}`)}`}>{email}</a></article> : null}
        {member.channels.map((channel) => <article key={channel.id}><span>OFFICIAL CHANNEL</span><h3>{channel.label}</h3><a href={channel.url} target="_blank" rel="noreferrer">Open channel</a></article>)}
        {member.links.map((link) => <article key={link.id}><span>GO FURTHER</span><h3>{link.label}</h3><a href={link.url} target="_blank" rel="noreferrer">Visit</a></article>)}
      </div></section>
    </main>
  );
}
