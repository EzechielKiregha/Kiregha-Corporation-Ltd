export const metadata = { title: "About", description: "The story and mission of Kiregha Corp." };

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-inner">
          <div className="eyebrow">Kiregha Corp · Elements of Progress</div>
          <h1>Built in Congo.<br />Designed for possibility.</h1>
          <p>We create technology with technical discipline, human clarity and an ambition to expand meaningful opportunity.</p>
        </div>
      </section>
      <section className="section-light">
        <div className="section-light-inner">
          <div className="positioning-grid">
            <div className="positioning-copy">
              <div className="section-kicker">Who we are</div>
              <h2>A software partner for consequential work.</h2>
              <p>Kiregha Corp is a Congolese technology company working across software engineering, digital products and intelligent systems. We combine the precision of engineering with the responsibility of product design.</p>
            </div>
            <div className="positioning-visual" aria-label="Abstract mineral-inspired brand visual" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>What guides the work.</h2>
        </div>
        <div className="process-grid">
          {[
            ["01", "Engineering with rigor", "Strong architecture and dependable execution are part of the product, not separate from it."],
            ["02", "Clarity over theatre", "We communicate trade-offs directly and design systems teams can understand and operate."],
            ["03", "Opportunity with intention", "We connect African ambition to global standards while creating durable technology opportunities."],
            ["04", "Partnership over transactions", "We build lasting relationships through honest collaboration and measurable usefulness."],
          ].map(([number, title, text]) => (
            <article className="process-step" key={number}>
              <div className="process-number">{number}</div>
              <div className="process-orbit" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
