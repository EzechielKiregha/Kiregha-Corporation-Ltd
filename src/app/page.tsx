import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { elements, processSteps, projects } from "@/lib/cms";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Engineering · Design · Intelligence</div>
            <h1>Ideas are raw material. We engineer <em>what they become.</em></h1>
            <p>Kiregha Corp designs and engineers digital products, intelligent systems and scalable technology solutions that transform ambitious ideas into meaningful outcomes.</p>
            <div className="hero-actions">
              <Link href="/elements" className="button button-primary">Explore our elements <ArrowRight size={16} /></Link>
              <Link href="/contact" className="button button-secondary">Start a project</Link>
            </div>
          </div>
          <div className="crystal-field" aria-hidden="true">
            <div className="crystal"><i /><i /><i /></div>
            <div className="crystal-label">Atomic ambition<br />Engineered progress</div>
          </div>
        </div>
      </section>
      <div className="marquee" aria-label="Brand statement">
        <div className="marquee-track">
          <span>Digital products <b>◆</b> Intelligent systems <b>◆</b> Scalable infrastructure <b>◆</b> Technology with purpose <b>◆</b></span>
          <span>Digital products <b>◆</b> Intelligent systems <b>◆</b> Scalable infrastructure <b>◆</b> Technology with purpose <b>◆</b></span>
        </div>
      </div>
      <section className="section section-dark">
        <div className="section-kicker">Our element architecture</div>
        <div className="section-heading">
          <h2>Eight disciplines.<br />One engineering core.</h2>
          <p>Our capabilities are organized as a periodic system: distinct in purpose, connected in practice and designed to combine around complex ambitions.</p>
        </div>
        <div className="elements-grid">
          {elements.map((element) => (
            <Link href={`/elements/${element.slug}`} className="element-card" style={{ "--accent": element.accent } as React.CSSProperties} key={element.slug}>
              <div className="element-top"><span>{element.atomicNumber}</span><span>{element.category}</span></div>
              <div className="element-symbol">{element.symbol}</div>
              <div className="element-name">{element.elementName}</div>
              <h3>{element.title}</h3>
              <p>{element.shortDescription}</p>
              <span className="element-link">View element <ArrowUpRight size={13} /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section-light">
        <div className="section-light-inner">
          <div className="positioning-grid">
            <div className="positioning-visual" aria-label="Abstract cobalt mineral structure" />
            <div className="positioning-copy">
              <div className="section-kicker">Elements of progress</div>
              <h2>Software should move an organization forward.</h2>
              <p>We work across strategy, design and engineering to turn difficult operational questions into focused digital systems. Our identity is shaped by Congolese ambition and international standards—technical in discipline, warm in collaboration and exact in execution.</p>
              <Link href="/about" className="button button-secondary" style={{ borderColor: "#172236", marginTop: 24 }}>Discover our story <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="section-kicker">Our engineering process</div>
        <div className="section-heading">
          <h2>From uncertainty<br />to capability.</h2>
          <p>Four disciplined stages keep decisions visible, stakeholders aligned and the product useful before, during and after launch.</p>
        </div>
        <div className="process-grid">
          {processSteps.map((step) => (
            <article className="process-step" key={step.number}>
              <div className="process-number">{step.number}</div>
              <div className="process-orbit" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-dark">
        <div className="section-kicker">Selected work</div>
        <div className="section-heading">
          <h2>Evidence, once it is ours to tell.</h2>
          <p>Case studies remain unpublished until client permissions, descriptions and outcomes have been reviewed.</p>
        </div>
        <div className="elements-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          {projects.slice(0, 2).map((project) => (
            <article className="element-card" style={{ "--accent": "#365cc5" } as React.CSSProperties} key={project.slug}>
              <div className="element-top"><span>{project.industry}</span><span>Draft portfolio entry</span></div>
              <div className="element-symbol" style={{ fontSize: 44 }}>{project.name}</div>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="contact-band">
        <div className="contact-band-inner">
          <h2>What should your next system become?</h2>
          <Link href="/contact" className="button">Start a project <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
