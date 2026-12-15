import { connection } from "next/server";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";

export const instant = false;
export async function generateMetadata() {
  return getCmsMetadata("process");
}

export default async function ProcessPage() {
  await connection();
  const steps = await db.processStep.findMany({ where: { enabled: true }, orderBy: { position: "asc" } });

  return (
    <main>
      <PageHero slug="process" kicker="Four stages · One system" />
      <section className="section">
        <div className="process-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {steps.map((step) => (
            <article className="process-step" key={step.id}>
              <div className="process-number">{step.number}</div>
              <div className="process-orbit" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul className="rich-list" style={{ gridTemplateColumns: "1fr" }}>
                {step.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
