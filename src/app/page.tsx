import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { getCmsMetadata } from "@/components/public/cms-page";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("home");
}

function value(content: Prisma.JsonValue, key: string) {
  if (content !== null && typeof content === "object" && !Array.isArray(content)) {
    const item = content[key];
    return typeof item === "string" ? item : "";
  }
  return "";
}

export default async function Home() {
  await connection();
  const page = await db.page.findUnique({
    where: { slug: "home" },
    include: { sections: { where: { enabled: true }, orderBy: { position: "asc" } } },
  });
  if (!page || page.status !== "PUBLISHED") notFound();

  const [elements, processSteps, projects] = await Promise.all([
    db.elementService.findMany({
      where: { status: "PUBLISHED", visible: true },
      orderBy: [{ position: "asc" }, { atomicNumber: "asc" }],
    }),
    db.processStep.findMany({ where: { enabled: true }, orderBy: { position: "asc" } }),
    db.project.findMany({
      where: { status: "PUBLISHED", featured: true, noIndex: false },
      orderBy: { position: "asc" },
      take: 4,
    }),
  ]);

  return (
    <main>
      {page.sections.map((section) => {
        const eyebrow = value(section.content, "eyebrow");
        const heading = value(section.content, "heading");
        const body = value(section.content, "body");
        const ctaLabel = value(section.content, "ctaLabel");
        const ctaHref = value(section.content, "ctaHref");

        if (section.type === "Hero") {
          return (
            <Reveal as="section" className="hero" key={section.id}>
              <div className="hero-inner">
                <div className="hero-copy">
                  <div className="eyebrow">{eyebrow}</div>
                  <h1>{heading}</h1>
                  <p>{body}</p>
                  <div className="hero-actions">
                    {ctaLabel && ctaHref ? <Link href={ctaHref} className="button button-primary">{ctaLabel} <ArrowRight size={16} /></Link> : null}
                    <Link href={value(section.content, "secondaryCtaHref") || "/contact"} className="button button-secondary">
                      {value(section.content, "secondaryCtaLabel") || "Start a project"}
                    </Link>
                  </div>
                </div>
                <div className="hero-window" aria-hidden="true">
                  <div className="hero-window-pane" />
                  <div className="hero-window-pane" />
                  <div className="hero-window-pane" />
                  <div className="hero-window-pane" />
                  <div className="hero-window-brand">
                    <Image src="/kiregha-mark.svg" alt="" width={76} height={76} />
                    <span>KIREGHA <b>CORP</b></span>
                    <small>Elements of progress</small>
                  </div>
                </div>
                <div className="crystal-field" aria-hidden="true">
                  <div className="crystal"><i /><i /><i /></div>
                  <div className="crystal-label">Atomic ambition<br />Engineered progress</div>
                </div>
              </div>
            </Reveal>
          );
        }

        if (section.type === "Marquee") {
          const message = heading || body;
          return (
            <div className="marquee" aria-label="Brand statement" key={section.id}>
              <div className="marquee-track"><span>{message} <b>◆</b> {message} <b>◆</b></span><span>{message} <b>◆</b> {message} <b>◆</b></span></div>
            </div>
          );
        }

        if (section.type === "RichText") {
          return (
            <Reveal as="section" className="section-light" key={section.id}>
              <div className="section-light-inner">
                <div className="positioning-grid">
                  <div className="positioning-visual" aria-label="Abstract mineral-inspired structure" />
                  <div className="positioning-copy">
                    <div className="section-kicker">{eyebrow}</div>
                    <h2>{heading}</h2>
                    <p>{body}</p>
                    {ctaLabel && ctaHref ? <Link href={ctaHref} className="button button-secondary" style={{ borderColor: "#172236", marginTop: 24 }}>{ctaLabel} <ArrowRight size={16} /></Link> : null}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        }

        if (section.type === "ElementGrid") {
          return (
            <Reveal as="section" className="section section-dark" key={section.id}>
              <div className="section-kicker">{eyebrow}</div>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <Stagger className="elements-grid">
                {elements.map((element) => (
                  <StaggerItem key={element.id}>
                  <Link href={`/elements/${element.slug}`} className="element-card" style={{ "--accent": element.accent ?? "#1682DB" } as React.CSSProperties}>
                    <div className="element-top"><span>{element.atomicNumber}</span><span>{element.category}</span></div>
                    <div className="element-symbol">{element.symbol}</div>
                    <div className="element-name">{element.elementName}</div>
                    <h3>{element.title}</h3>
                    <p>{element.shortDescription}</p>
                    <span className="element-link">View element <ArrowUpRight size={13} /></span>
                  </Link>
                  </StaggerItem>
                ))}
              </Stagger>
              {ctaLabel && ctaHref ? <Link href={ctaHref} className="button button-secondary" style={{ marginTop: 28 }}>{ctaLabel} <ArrowRight size={16} /></Link> : null}
            </Reveal>
          );
        }

        if (section.type === "Process") {
          return (
            <section className="section section-dark" key={section.id}>
              <div className="section-kicker">{eyebrow}</div>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              <div className="process-grid">
                {processSteps.map((step) => (
                  <article className="process-step" key={step.id}>
                    <div className="process-number">{step.number}</div><div className="process-orbit" aria-hidden="true" />
                    <h3>{step.title}</h3><p>{step.description}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        }

        if (section.type === "ProjectGrid") {
          return (
            <section className="section section-dark" key={section.id}>
              <div className="section-kicker">{eyebrow}</div>
              <div className="section-heading"><h2>{heading}</h2><p>{body}</p></div>
              {projects.length ? (
                <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
                  {projects.map((project) => (
                    <Link href={`/work/${project.slug}`} className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.id}>
                      <div className="element-top"><span>{project.industry}</span><span>Featured</span></div>
                      <h3 className="project-card-title">{project.name}</h3><p>{project.summary}</p>
                    </Link>
                  ))}
                </div>
              ) : <p className="project-pending">{body}</p>}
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

        return null;
      })}
    </main>
  );
}
