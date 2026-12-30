import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";
import { ContactForm } from "@/components/contact/contact-form";
import { PublicCardCover } from "@/components/public/public-card-cover";

export async function getCmsMetadata(slug: string) {
  await connection();
  const page = await db.page.findUnique({ where: { slug } });
  if (!page || page.status !== "PUBLISHED") {
    return { title: "Not found", robots: { index: false, follow: false } };
  }
  return {
    title: page.seoTitle ?? page.title,
    description: page.seoDescription ?? page.description ?? undefined,
    alternates: page.canonicalUrl ? { canonical: page.canonicalUrl } : undefined,
    robots: { index: !page.noIndex, follow: !page.noIndex },
    openGraph: {
      title: page.seoTitle ?? page.title,
      description: page.seoDescription ?? page.description ?? undefined,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

function value(content: Prisma.JsonValue, key: string) {
  if (content !== null && typeof content === "object" && !Array.isArray(content)) {
    const item = content[key];
    return typeof item === "string" ? item : "";
  }
  return "";
}

export async function PageHero({ slug, kicker }: { slug: string; kicker: string }) {
  await connection();
  const page = await db.page.findUnique({
    where: { slug },
    include: { sections: { where: { type: "Hero", enabled: true }, orderBy: { position: "asc" }, take: 1 } },
  });
  if (!page || page.status !== "PUBLISHED") notFound();
  const section = page.sections[0];
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <div className="eyebrow">{section ? value(section.content, "eyebrow") : kicker}</div>
        <h1>{section ? value(section.content, "heading") || page.title : page.title}</h1>
        <p>{section ? value(section.content, "body") || page.description : page.description}</p>
        {section && value(section.content, "ctaLabel") && value(section.content, "ctaHref") ? (
          <Link className="button button-primary" href={value(section.content, "ctaHref")}>
            {value(section.content, "ctaLabel")} <ArrowRight size={16} />
          </Link>
        ) : null}
      </div>
    </section>
  );
}

export async function CmsContentPage({ slug, preview = false }: { slug: string; preview?: boolean }) {
  await connection();
  const page = await db.page.findUnique({
    where: { slug },
    include: { sections: { orderBy: { position: "asc" } } },
  });
  if (!page || (!preview && page.status !== "PUBLISHED")) notFound();

  const defaultAboutSections = [
    {
      type: "TeamGrid",
      title: "Meet the team",
      content: {
        eyebrow: "THE PEOPLE BEHIND THE ENGINEERING",
        heading: "Meet the people shaping what comes next.",
        body: "A team of builders bringing care, curiosity and engineering discipline to every challenge.",
      },
    },
  ] as const;
  const configuredAboutTypes = new Set(page.sections.map((section) => section.type));
  const sections: (typeof page.sections)[number][] = page.sections.filter((section) => section.enabled);
  if (slug === "about") {
    const missingAboutSections = defaultAboutSections
      .filter((section) => !configuredAboutTypes.has(section.type))
      .map((section) => ({
        id: `default-about-${section.type.toLowerCase()}`,
        type: section.type,
        title: section.title,
        enabled: true,
        position: 0,
        content: section.content,
        pageId: page.id,
        createdAt: page.createdAt,
        updatedAt: page.updatedAt,
      }));
    const callToActionIndex = sections.findIndex((section) => section.type === "CTA");
    sections.splice(callToActionIndex < 0 ? sections.length : callToActionIndex, 0, ...missingAboutSections);
  }

  const [elements, steps, projects, members, testimonials, faqs, products, openJobs, settings] = await Promise.all([
    db.elementService.findMany({ where: { status: "PUBLISHED", visible: true }, orderBy: { position: "asc" } }),
    db.processStep.findMany({ where: { enabled: true }, orderBy: { position: "asc" } }),
    db.project.findMany({ where: { status: "PUBLISHED", noIndex: false }, orderBy: [{ featured: "desc" }, { position: "asc" }] }),
    db.teamMember.findMany({ where: { published: true, profileVisibility: true }, orderBy: { position: "asc" } }),
    db.testimonial.findMany({ where: { published: true }, orderBy: { attribution: "asc" } }),
    db.fAQ.findMany({ where: { published: true }, orderBy: { position: "asc" } }),
    db.product.findMany({ where: { status: "PUBLISHED", visible: true, noIndex: false }, orderBy: [{ featured: "desc" }, { position: "asc" }] }).catch(() => []),
    db.job.findMany({ where: { status: "OPEN", OR: [{ applicationDeadline: null }, { applicationDeadline: { gte: new Date() } }] }, orderBy: [{ featured: "desc" }, { position: "asc" }] }).catch(() => []),
    db.siteSettings.findFirst({ select: { memberProfilesEnable: true } }),
  ]);
  const publicMembers = settings?.memberProfilesEnable === false ? [] : members;

  return (
    <main>
      {sections.map((section) => {
        const eyebrow = value(section.content, "eyebrow");
        const heading = value(section.content, "heading");
        const body = value(section.content, "body");
        const ctaLabel = value(section.content, "ctaLabel");
        const ctaHref = value(section.content, "ctaHref");

        if (section.type === "Hero") {
          return (
            <section className="page-hero" key={section.id}>
              <div className="page-hero-inner">
                <div className="eyebrow">{eyebrow}</div>
                <h1>{heading || page.title}</h1>
                <p>{body || page.description}</p>
                {ctaLabel && ctaHref ? <Link className="button button-primary" href={ctaHref}>{ctaLabel} <ArrowRight size={16} /></Link> : null}
              </div>
            </section>
          );
        }

        if (section.type === "RichText" || section.type === "FeatureGrid") {
          return (
            <section className="section-light" key={section.id}>
              <div className="section-light-inner">
                <div className="positioning-copy cms-rich-text">
                  <div className="section-kicker">{eyebrow}</div>
                  <h2>{heading}</h2>
                  <p>{body}</p>
                  {ctaLabel && ctaHref ? <Link href={ctaHref} className="button button-secondary">{ctaLabel} <ArrowRight size={16} /></Link> : null}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "CTA") {
          return (
            <section className="contact-band" key={section.id}>
              <div className="contact-band-inner">
                <h2>{heading}</h2>
                {ctaLabel && ctaHref ? <Link href={ctaHref} className="button">{ctaLabel} <ArrowUpRight size={16} /></Link> : null}
              </div>
            </section>
          );
        }

        if (section.type === "Contact") {
          return (
            <section className="section" key={section.id}>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <ContactForm />
            </section>
          );
        }

        if (section.type === "ElementGrid") {
          return (
            <section className="section" key={section.id}>
              <div className="section-kicker">{eyebrow}</div><div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="elements-grid">{elements.map((element) => (
                <Link href={`/elements/${element.slug}`} className="element-card" style={{ "--accent": element.accent ?? "#1682DB" } as React.CSSProperties} key={element.id}>
                  <div className="element-top"><span>{element.atomicNumber}</span><span>{element.category}</span></div><div className="element-symbol">{element.symbol}</div>
                  <div className="element-name">{element.elementName}</div><h3>{element.title}</h3><p>{element.shortDescription}</p>
                </Link>
              ))}</div>
            </section>
          );
        }

        if (section.type === "Process") {
          return (
            <section className="section" key={section.id}>
              <div className="section-kicker">{eyebrow}</div><div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="process-grid">{steps.map((step) => <article className="process-step" key={step.id}>
                <div className="process-number">{step.number}</div><div className="process-orbit" /><h3>{step.title}</h3><p>{step.description}</p>
              </article>)}</div>
            </section>
          );
        }

        if (section.type === "ProjectGrid") {
          return (
            <section className="section" key={section.id}>
              <div className="section-kicker">{eyebrow}</div><div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="elements-grid public-card-grid">{projects.map((project) => <Link href={`/work/${project.slug}`} className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.id}>
                <PublicCardCover src={project.coverImageUrl ?? project.gallery[0] ?? project.images[0]} alt={`${project.name} cover`} />
                <div className="element-top"><span>{project.industry}</span><span>{project.featured ? "Featured" : "Case study"}</span></div><h3>{project.name}</h3><p>{project.summary}</p>
              </Link>)}</div>
            </section>
          );
        }

        if (section.type === "ProductGrid" || section.type === "PartnerProductGrid" || section.type === "CompanyProductGrid") {
          const filtered = section.type === "PartnerProductGrid"
            ? products.filter((product) => product.source === "SPONSOR_COLLAB")
            : section.type === "CompanyProductGrid"
              ? products.filter((product) => product.source === "KIREGHA")
              : products;
          return (
            <section className="section" key={section.id}>
              <div className="section-kicker">{eyebrow}</div><div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              {filtered.length ? <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>{filtered.map((product) => <Link className="element-card" href={`/products/${product.slug}`} key={product.id}>
                <div className="element-top"><span>{product.category ?? "Product"}</span><span>{product.source === "KIREGHA" ? "From Kiregha Corp" : product.partnerName ?? "Partner"}</span></div><h3>{product.name}</h3><p>{product.summary ?? product.tagline}</p>
              </Link>)}</div> : <p className="public-content-empty">No products are published in this section yet.</p>}
            </section>
          );
        }

        if (section.type === "JobList") {
          return (
            <section className="section" key={section.id}>
              <div className="section-kicker">{eyebrow}</div><div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              {openJobs.length ? <div className="elements-grid public-card-grid">{openJobs.map((job) => <Link className="element-card" href={`/dev-jobs/${job.slug}`} key={job.id}>
                <PublicCardCover src={job.coverImageUrl} alt={`${job.title} cover`} />
                <div className="element-top"><span>{job.department ?? "Team"}</span><span>{job.location ?? "Location flexible"}</span></div><h3>{job.title}</h3><p>{job.summary}</p>
              </Link>)}</div> : <p className="public-content-empty">No open positions at the moment. Please check back later for future opportunities.</p>}
            </section>
          );
        }

        if (section.type === "TeamGrid") {
          return (
            <section className="section" key={section.id}>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="elements-grid team-grid">{publicMembers.length ? publicMembers.map((member) => {
                const profileContent = (
                  <>
                    {member.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="team-profile-image" src={member.imageUrl} alt={member.name} loading="lazy" />
                    ) : null}
                    <div className={`team-profile-copy${member.imageUrl ? "" : " team-profile-copy-full"}`}>
                      <h3>{member.name}</h3>
                      <p className="team-profile-role">{member.role}</p>
                      {member.shortBiography || member.biography ? <p className="team-profile-bio">{member.shortBiography ?? member.biography}</p> : null}
                    </div>
                  </>
                );
                return member.slug ? (
                  <Link href={`/about/${member.slug}`} className="element-card team-profile-card" key={member.id} aria-label={`View ${member.name}'s profile`}>
                    {profileContent}
                  </Link>
                ) : (
                  <article className="element-card team-profile-card" key={member.id}>{profileContent}</article>
                );
              }) : <p className="public-content-empty">Team profiles will appear here when approved for publication.</p>}</div>
            </section>
          );
        }

        if (section.type === "Testimonials") {
          return (
            <section className="section" key={section.id}>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="elements-grid testimonial-grid">{testimonials.length ? testimonials.map((testimonial) => <blockquote className="element-card" key={testimonial.id}>
                <p>“{testimonial.quote}”</p><h3>{testimonial.attribution}</h3><p>{[testimonial.position, testimonial.company].filter(Boolean).join(" · ")}</p>
              </blockquote>) : <p className="public-content-empty">Client testimonials are published only with approval.</p>}</div>
            </section>
          );
        }

        if (section.type === "FAQ") {
          return (
            <section className="section" key={section.id}>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="faq-list">{faqs.map((faq) => <details className="faq-item" key={faq.id}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
            </section>
          );
        }

        if (section.type === "Marquee") {
          const message = heading || body;
          return <div className="marquee" key={section.id}><div className="marquee-track"><span>{message} <b>◆</b> {message} <b>◆</b></span><span>{message} <b>◆</b> {message} <b>◆</b></span></div></div>;
        }
        return null;
      })}
    </main>
  );
}
