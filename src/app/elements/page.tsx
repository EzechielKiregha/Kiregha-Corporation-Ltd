import { connection } from "next/server";
import { db } from "@/lib/db";
import { ElementDirectory } from "@/components/elements/element-directory";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("elements");
}

export default async function ElementsPage() {
  await connection();
  const elements = await db.elementService.findMany({
    where: { status: "PUBLISHED", visible: true },
    orderBy: [{ position: "asc" }, { atomicNumber: "asc" }],
    select: {
      atomicNumber: true, symbol: true, elementName: true, slug: true, category: true,
      title: true, shortDescription: true, detailedDescription: true, capabilities: true,
      deliverables: true, technologies: true, projectExamples: true, accent: true,
    },
  });

  return (
    <main>
      <PageHero slug="elements" kicker="The element architecture" />
      <section className="section">
        <ElementDirectory elements={elements} />
      </section>
    </main>
  );
}
