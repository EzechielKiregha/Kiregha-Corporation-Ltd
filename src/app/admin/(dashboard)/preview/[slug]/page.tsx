import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export const instant = false;
export const metadata = { robots: { index: false, follow: false, nocache: true } };

function contentValue(content: Prisma.JsonValue, key: string) {
  if (content !== null && typeof content === "object" && !Array.isArray(content)) {
    const value = content[key];
    return typeof value === "string" ? value : "";
  }
  return "";
}

export default async function AdminPagePreview({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  await requireAdmin();
  const { slug } = await params;
  const page = await db.page.findUnique({
    where: { slug },
    include: { sections: { where: { enabled: true }, orderBy: { position: "asc" } } },
  });
  if (!page) notFound();

  return (
    <main>
      <div className="preview-banner">ADMIN PREVIEW · {page.status}</div>
      {page.sections.map((section) => (
        <section className={section.type === "Hero" ? "page-hero" : "section"} key={section.id}>
          <div className={section.type === "Hero" ? "page-hero-inner" : ""}>
            {contentValue(section.content, "eyebrow") ? <div className="eyebrow">{contentValue(section.content, "eyebrow")}</div> : null}
            <h1>{contentValue(section.content, "heading") || section.title || page.title}</h1>
            <p className="preview-body">{contentValue(section.content, "body")}</p>
            {contentValue(section.content, "ctaLabel") && contentValue(section.content, "ctaHref")
              ? <a className="button button-primary" href={contentValue(section.content, "ctaHref")}>{contentValue(section.content, "ctaLabel")}</a>
              : null}
          </div>
        </section>
      ))}
    </main>
  );
}
