import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";

type Params = Promise<{ memberSlug: string }>;
export const instant = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({ where: { slug: memberSlug } });
  if (!member || !member.published || !member.profileVisibility || member.noIndex) {
    return { title: "Profile", robots: { index: false, follow: false } };
  }
  return {
    title: member.seoTitle ?? `${member.name} | Kiregha Corp`,
    description: member.seoDescription ?? member.shortBiography ?? member.biography ?? undefined,
    openGraph: member.ogImage ? { images: [member.ogImage] } : undefined,
  };
}

export default async function MemberProfilePage({ params }: { params: Params }) {
  await connection();
  const { memberSlug } = await params;
  const member = await db.teamMember.findUnique({
    where: { slug: memberSlug },
    include: {
      expertise: { where: { visible: true }, include: { expertise: true }, orderBy: { position: "asc" } },
      projects: { where: { visible: true }, include: { project: true }, orderBy: { position: "asc" } },
      products: { where: { visible: true }, include: { product: true }, orderBy: { position: "asc" } },
      channels: { where: { public: true }, orderBy: { position: "asc" } },
    },
  });
  if (!member || !member.published || !member.profileVisibility) notFound();

  return (
    <main>
      <section className="member-profile-hero">
        <div className="member-profile-hero-inner">
          <div className="member-profile-copy">
            <p className="eyebrow">KIREGHA CORP · {member.role}</p>
            <h1>{member.heroTitle ?? member.name}</h1>
            <p className="member-headline">{member.professionalHeadline ?? member.role}</p>
            <p className="member-introduction">{member.heroSubtitle ?? member.shortBiography ?? member.biography}</p>
            {(member.location || member.availability) ? <div className="member-meta"><span>{member.location}</span>{member.availability ? <span>{member.availability}</span> : null}</div> : null}
            <div className="member-actions">
              <Link className="button button-primary" href={`/about/${member.slug}/portfolio`}>View portfolio <ArrowRight size={16} /></Link>
              <Link className="button button-secondary" href={`/about/${member.slug}/contact`}>Contact <ArrowUpRight size={16} /></Link>
            </div>
            <nav className="member-subnav" aria-label="Member profile pages">
              <Link href={`/about/${member.slug}/bio`}>Biography</Link>
              <Link href={`/about/${member.slug}/portfolio`}>Portfolio</Link>
              <Link href={`/about/${member.slug}/contact`}>Contact</Link>
            </nav>
          </div>
          {member.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="member-profile-portrait" src={member.imageUrl} alt={`Professional portrait of ${member.name}`} />
          ) : <div className="member-profile-portrait member-profile-placeholder" aria-label={`${member.name} profile image not yet configured`} />}
        </div>
      </section>

      {member.founder ? (
        <section className="section-light">
          <div className="section-light-inner member-founder-note">
            <div className="section-kicker">FOUNDER&apos;S NOTE</div>
            {/* <h2>A personal note</h2> */}
            <p>{member.shortBiography ?? member.biography ?? "The founder's note will appear here when published."}</p>
          </div>
        </section>
      ) : null}

      {member.products.length ? (
        <section className="section">
          <div className="section-kicker">CONTRIBUTIONS</div><div className="section-heading"><h2>Products involved in</h2><p>Verified product relationships and contributions.</p></div>
          <div className="elements-grid">
            {member.products.filter(({ product }) => product.status === "PUBLISHED" && product.visible).map(({ product, relationshipType, description }) => (
              <Link className="element-card" href={`/products/${product.slug}`} key={product.id}>
                <div className="element-top"><span>{relationshipType}</span><span>{product.category ?? "Product"}</span></div>
                <h3>{product.name}</h3><p>{description ?? product.summary ?? product.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {member.expertise.length ? (
        <section className="section-light">
          <div className="section-light-inner">
            <div className="section-kicker">EXPERTISE</div><div className="section-heading"><h2>Professional capabilities</h2></div>
            <div className="member-expertise-grid">{member.expertise.map(({ id, expertise: item, description }) => <article key={id}><span>{item.category}</span><h3>{item.name}</h3><p>{description ?? item.description}</p></article>)}</div>
          </div>
        </section>
      ) : null}

      {member.channels.length ? (
        <section className="section">
          <div className="section-heading"><h2>Official channels</h2></div>
          <div className="member-channel-links">{member.channels.map((channel) => <a href={channel.url} target="_blank" rel="noreferrer" key={channel.id}>{channel.label} <ArrowUpRight size={14} /></a>)}</div>
        </section>
      ) : null}
    </main>
  );
}
