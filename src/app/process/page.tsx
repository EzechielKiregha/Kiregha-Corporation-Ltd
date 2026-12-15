import { processSteps } from "@/lib/cms";

export const metadata = { title: "Process", description: "The Kiregha Corp engineering process." };

export default function ProcessPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Four stages · One system</div>
          <h1>From signal<br />to scale.</h1>
          <p>Our process keeps strategy, design and engineering connected while making uncertainty visible and manageable.</p>
        </div>
      </section>
      <section className="section">
        <div className="process-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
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
