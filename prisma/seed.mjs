import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL must be configured before seeding.");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

const elements = [
  { atomicNumber: 14, symbol: "Si", elementName: "Silicon", slug: "silicon", category: "Digital Platforms", title: "Web Platforms & SaaS Engineering", shortDescription: "Purpose-built platforms engineered for growth, adoption and long-term change.", detailedDescription: "We transform critical ideas into resilient web platforms and SaaS products, combining strong information architecture, thoughtful interfaces and dependable engineering.", capabilities: ["Corporate websites", "E-commerce platforms", "SaaS applications", "Enterprise portals", "Customer dashboards", "Multi-tenant applications", "Progressive Web Apps"], deliverables: ["Product architecture", "Responsive frontend", "API integration", "Deployment pipeline", "Operational documentation"], technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Vercel"], projectExamples: ["USCOR Marketplace 2.0", "KAMEGA Shop"], accent: "#1682DB" },
  { atomicNumber: 26, symbol: "Fe", elementName: "Iron", slug: "iron", category: "Systems", title: "Backend & Systems Engineering", shortDescription: "Reliable services and integrations that become the backbone of digital operations.", detailedDescription: "We design secure, observable backend systems and integrations that keep business operations dependable from the first request to global scale.", capabilities: ["REST APIs", "GraphQL APIs", "Backend architecture", "Database design", "Business process automation", "System integrations", "Distributed systems"], deliverables: ["Technical architecture", "API platform", "Data model", "Monitoring", "Reliability runbooks"], technologies: ["Node.js", "Prisma", "PostgreSQL", "Redis", "Docker"], projectExamples: ["Lachs Golden ERP", "URUTI Hub"], accent: "#D43C43" },
  { atomicNumber: 29, symbol: "Cu", elementName: "Copper", slug: "copper", category: "Experience", title: "Product Design & User Experience", shortDescription: "Clear, accessible experiences shaped around real people and measurable decisions.", detailedDescription: "We turn complex product requirements into intuitive journeys, coherent design systems and high-fidelity interactive experiences.", capabilities: ["UI/UX design", "Product research", "Wireframing", "Interactive prototypes", "Design systems", "Responsive interfaces", "Frontend engineering"], deliverables: ["Research synthesis", "User journeys", "Design system", "Interactive prototype", "Production UI"], technologies: ["Figma", "React", "TypeScript", "Motion", "Storybook"], projectExamples: ["USCOR Marketplace 2.0", "KAMEGA Shop"], accent: "#B96B43" },
  { atomicNumber: 79, symbol: "Au", elementName: "Gold", slug: "gold", category: "Intelligence", title: "Artificial Intelligence & Automation", shortDescription: "Practical intelligence embedded into workflows, products and decisions.", detailedDescription: "We introduce AI where it creates genuine operational value, with secure architecture, human oversight and measurable outcomes.", capabilities: ["AI integrations", "Intelligent workflows", "Business automation", "AI-powered assistants", "Process optimization", "AI application development"], deliverables: ["Use-case discovery", "AI prototype", "Secure integration", "Evaluation framework"], technologies: ["OpenAI", "Vector databases", "Python", "TypeScript"], projectExamples: [], accent: "#D8AE42" },
  { atomicNumber: 27, symbol: "Co", elementName: "Cobalt", slug: "cobalt", category: "Infrastructure", title: "Cloud & DevOps Engineering", shortDescription: "Secure delivery systems that make software faster to ship and safer to operate.", detailedDescription: "We build cloud foundations, deployment pipelines and operational safeguards that support confident release cycles and sustainable growth.", capabilities: ["Cloud infrastructure", "CI/CD pipelines", "Deployment automation", "Containerization", "Infrastructure monitoring", "Application scaling", "Cloud architecture"], deliverables: ["Cloud architecture", "Infrastructure as code", "CI/CD pipeline", "Observability", "Scaling plan"], technologies: ["Vercel", "Azure", "Docker", "GitHub Actions", "Terraform"], projectExamples: ["USCOR Marketplace 2.0"], accent: "#365CC5" },
  { atomicNumber: 47, symbol: "Ag", elementName: "Silver", slug: "silver", category: "Data", title: "Data Engineering & Integrations", shortDescription: "Connected data systems that turn fragmented signals into useful operational insight.", detailedDescription: "We connect platforms and transform data into dependable pipelines, dashboards and reporting systems teams can trust.", capabilities: ["Data pipelines", "Analytics dashboards", "Data visualization", "Third-party integrations", "Reporting systems", "Data management"], deliverables: ["Integration map", "Data pipeline", "Analytics model", "Dashboard"], technologies: ["PostgreSQL", "dbt", "Power BI", "Python", "REST APIs"], projectExamples: ["Lachs Golden ERP"], accent: "#A7B1C0" },
  { atomicNumber: 22, symbol: "Ti", elementName: "Titanium", slug: "titanium", category: "Reliability", title: "Security & Quality Engineering", shortDescription: "Engineering discipline that protects users, systems and business continuity.", detailedDescription: "We embed security and quality throughout delivery, using testing, threat-aware review and performance engineering to reduce avoidable risk.", capabilities: ["Application security", "Quality assurance", "Automated testing", "Performance optimization", "Security assessments", "Reliability engineering"], deliverables: ["Security review", "Test strategy", "Automated tests", "Performance report"], technologies: ["Playwright", "Vitest", "OWASP", "GitHub Actions"], projectExamples: [], accent: "#D8AE42" },
  { atomicNumber: 3, symbol: "Li", elementName: "Lithium", slug: "lithium", category: "Mobile", title: "Mobile & Cross-Platform Applications", shortDescription: "Connected mobile experiences that remain useful wherever work happens.", detailedDescription: "We build focused mobile applications and cross-platform products that connect people to real operational workflows.", capabilities: ["Mobile applications", "Cross-platform development", "API-connected platforms", "Offline-first experiences", "Mobile application architecture"], deliverables: ["Mobile architecture", "Cross-platform app", "API integration", "Release configuration"], technologies: ["React Native", "Expo", "TypeScript", "PostgreSQL"], projectExamples: ["URUTI Hub"], accent: "#1682DB" },
];

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "kiregha-default" },
    update: {},
    create: {
      id: "kiregha-default",
      companyName: "KIREGHA CORP",
      contactEmail: "hello@kiregha.com",
      footerDescription: "Digital products, intelligent systems and scalable technology infrastructure.",
      copyrightText: "© Kiregha Corp",
    },
  });

  for (let position = 0; position < elements.length; position += 1) {
    const element = { ...elements[position], position, featured: position < 3, status: "PUBLISHED", visible: true };
    const existing = await prisma.elementService.findUnique({ where: { slug: element.slug } });
    if (!existing) {
      await prisma.elementService.create({ data: element });
    } else if (existing.capabilities.length === 0) {
      await prisma.elementService.update({ where: { id: existing.id }, data: element });
    }
  }

  const steps = [
    ["01", "Discover & Understand", "Understand the client's business, requirements, challenges and goals.", ["Stakeholder interviews", "Requirements"]],
    ["02", "Architect & Design", "Plan architecture, data models, user journeys and technical direction.", ["Architecture", "Design system"]],
    ["03", "Engineer & Validate", "Build, test, optimize and deploy reliable software.", ["Production increment", "Automated testing"]],
    ["04", "Evolve & Scale", "Maintain, improve, monitor and extend the product.", ["Observability", "Continuous improvement"]],
  ];
  for (let position = 0; position < steps.length; position += 1) {
    const [number, title, description, deliverables] = steps[position];
    const existing = await prisma.processStep.findFirst({ where: { number } });
    if (existing) {
      await prisma.processStep.update({ where: { id: existing.id }, data: { title, description, deliverables, position, enabled: true } });
    } else {
      await prisma.processStep.create({ data: { number, title, description, deliverables, position, enabled: true } });
    }
  }

  const pages = [
    { slug: "home", title: "Homepage", description: "Kiregha Corp designs and engineers digital products, intelligent systems and scalable technology solutions.", status: "PUBLISHED", seoTitle: "Kiregha Corp | Elements of Progress" },
    { slug: "elements", title: "Elements", description: "Explore Kiregha Corp engineering capabilities.", status: "PUBLISHED" },
    { slug: "process", title: "Process", description: "The Kiregha Corp engineering process.", status: "PUBLISHED" },
    { slug: "work", title: "Work", description: "Selected Kiregha Corp work.", status: "PUBLISHED" },
    { slug: "about", title: "About", description: "The story and mission of Kiregha Corp.", status: "PUBLISHED" },
    { slug: "contact", title: "Contact", description: "Start a project with Kiregha Corp.", status: "PUBLISHED" },
    { slug: "privacy", title: "Privacy", description: "Privacy information for Kiregha Corp.", status: "PUBLISHED", noIndex: true },
    { slug: "terms", title: "Terms", description: "Website terms for Kiregha Corp.", status: "PUBLISHED", noIndex: true },
  ];
  for (const page of pages) {
    const existing = await prisma.page.findUnique({ where: { slug: page.slug } });
    if (!existing) await prisma.page.create({ data: page });
  }

  const home = await prisma.page.findUnique({ where: { slug: "home" } });
  if (home) {
    const homeSections = [
      { type: "Hero", title: "Homepage hero", position: 0, content: { eyebrow: "ENGINEERING · DESIGN · INTELLIGENCE", heading: "Ideas are raw material. We engineer what they become.", body: "Kiregha Corp designs and engineers digital products, intelligent systems and scalable technology solutions that transform ambitious ideas into meaningful outcomes.", ctaLabel: "Explore our elements", ctaHref: "/elements", secondaryCtaLabel: "Start a project", secondaryCtaHref: "/contact" } },
      { type: "Marquee", title: "Brand statement", position: 1, content: { heading: "Digital products · Intelligent systems · Scalable infrastructure · Technology with purpose" } },
      { type: "RichText", title: "Positioning", position: 2, content: { eyebrow: "ELEMENTS OF PROGRESS", heading: "Software should move an organization forward.", body: "We work across strategy, design and engineering to turn difficult operational questions into focused digital systems. Our identity is shaped by Congolese ambition and international standards—technical in discipline, warm in collaboration and exact in execution.", ctaLabel: "Discover our story", ctaHref: "/about" } },
      { type: "ElementGrid", title: "Elements", position: 3, content: { eyebrow: "OUR ELEMENT ARCHITECTURE", heading: "Eight disciplines. One engineering core.", body: "Distinct in purpose, connected in practice and designed to combine around complex ambitions." } },
      { type: "Process", title: "Process", position: 4, content: { eyebrow: "OUR ENGINEERING PROCESS", heading: "From uncertainty to capability.", body: "Four disciplined stages keep decisions visible, stakeholders aligned and products useful." } },
      { type: "ProjectGrid", title: "Selected work", position: 5, content: { eyebrow: "SELECTED WORK", heading: "Evidence, once it is ours to tell.", body: "Case studies are published only after client permissions, descriptions and outcomes have been reviewed." } },
      { type: "CTA", title: "Project enquiry", position: 6, content: { heading: "What should your next system become?", ctaLabel: "Start a project", ctaHref: "/contact" } },
    ];
    for (const section of homeSections) {
      const exists = await prisma.pageSection.findFirst({ where: { pageId: home.id, title: section.title } });
      if (!exists) {
        await prisma.pageSection.create({ data: { ...section, pageId: home.id } });
      }
    }
  }

  const pageSections = {
    elements: [
      { type: "Hero", title: "Elements hero", position: 0, content: { eyebrow: "THE ELEMENT ARCHITECTURE", heading: "Capabilities, precisely composed.", body: "Each discipline has a clear role. Combined, they form complete digital systems—from research and interface to infrastructure and long-term operation." } },
      { type: "ElementGrid", title: "Elements directory", position: 1, content: { eyebrow: "ENGINEERING DISCIPLINES", heading: "Find the right elements.", body: "Explore the capabilities and building blocks behind each service." } },
    ],
    process: [
      { type: "Hero", title: "Process hero", position: 0, content: { eyebrow: "FOUR STAGES · ONE SYSTEM", heading: "From signal to scale.", body: "Our process keeps strategy, design and engineering connected while making uncertainty visible and manageable." } },
      { type: "Process", title: "Delivery stages", position: 1, content: { eyebrow: "OUR METHOD", heading: "A disciplined path to progress.", body: "Each stage builds on the previous one and keeps the team aligned." } },
    ],
    work: [
      { type: "Hero", title: "Work hero", position: 0, content: { eyebrow: "SELECTED WORK", heading: "Projects with purpose.", body: "Our public portfolio is published only after scope, attribution and outcomes have been reviewed." } },
      { type: "ProjectGrid", title: "Published projects", position: 1, content: { eyebrow: "CASE STUDIES", heading: "Selected work.", body: "Only projects approved for public presentation appear here." } },
    ],
    about: [
      { type: "Hero", title: "About hero", position: 0, content: { eyebrow: "KIREGHA CORP · ELEMENTS OF PROGRESS", heading: "Built in Congo. Designed for possibility.", body: "We create technology with technical discipline, human clarity and an ambition to expand meaningful opportunity." } },
      { type: "RichText", title: "Who we are", position: 1, content: { eyebrow: "WHO WE ARE", heading: "A software partner for consequential work.", body: "Kiregha Corp is a Congolese technology company working across software engineering, digital products and intelligent systems. We combine the precision of engineering with the responsibility of product design." } },
      { type: "RichText", title: "Our mission", position: 2, content: { eyebrow: "OUR MISSION", heading: "Create technology that expands possibility.", body: "We connect African ambition to global standards and build products that make organizations more capable." } },
      { type: "CTA", title: "About call to action", position: 3, content: { heading: "Have an ambitious idea?", ctaLabel: "Start a project", ctaHref: "/contact" } },
    ],
    contact: [
      { type: "Hero", title: "Contact hero", position: 0, content: { eyebrow: "PROJECT ENQUIRY", heading: "Bring us the challenge.", body: "Share what you are building, changing or trying to understand. We will respond with clear next steps." } },
    ],
    privacy: [
      { type: "Hero", title: "Privacy hero", position: 0, content: { eyebrow: "LEGAL · DRAFT FOR REVIEW", heading: "Privacy Policy", body: "This draft must be reviewed by qualified legal counsel before production publication." } },
      { type: "RichText", title: "Privacy draft", position: 1, content: { eyebrow: "DRAFT CONTENT", heading: "Information handling", body: "This draft policy describes how Kiregha Corp handles website and project-enquiry information. Review and replace this content with approved legal text before production publication." } },
    ],
    terms: [
      { type: "Hero", title: "Terms hero", position: 0, content: { eyebrow: "LEGAL · DRAFT FOR REVIEW", heading: "Terms of Use", body: "This draft must be reviewed before production publication." } },
      { type: "RichText", title: "Terms draft", position: 1, content: { eyebrow: "DRAFT CONTENT", heading: "Website terms", body: "These draft terms cover use of the Kiregha Corp website. The final terms must be reviewed and approved before production publication." } },
    ],
  };
  for (const [slug, sections] of Object.entries(pageSections)) {
    const page = await prisma.page.findUnique({ where: { slug } });
    if (!page) continue;
    for (const section of sections) {
      const exists = await prisma.pageSection.findFirst({ where: { pageId: page.id, title: section.title } });
      if (!exists) await prisma.pageSection.create({ data: { ...section, pageId: page.id } });
    }
  }

  const navigation = [
    { label: "Elements", href: "/elements", position: 0 },
    { label: "Process", href: "/process", position: 1 },
    { label: "Work", href: "/work", position: 2 },
    { label: "Story", href: "/about", position: 3 },
    { label: "Start a project", href: "/contact", position: 4, isCta: true },
  ];
  for (const item of navigation) {
    const exists = await prisma.navigationItem.findFirst({ where: { href: item.href } });
    if (!exists) await prisma.navigationItem.create({ data: item });
  }

  const projects = [
    ["USCOR Marketplace 2.0", "uscor-marketplace-2", "Digital Commerce", "A draft marketplace case study pending client-approved presentation details."],
    ["KAMEGA Shop", "kamega-shop", "Retail", "A draft commerce case study pending approved client information."],
    ["Lachs Golden ERP", "lachs-golden-erp", "Enterprise", "A draft operations case study pending approved implementation information."],
    ["URUTI Hub", "uruti-hub", "Mobile", "A draft application case study pending owner-approved content."],
  ];
  for (const [name, slug, industry, summary] of projects) {
    const exists = await prisma.project.findUnique({ where: { slug } });
    if (!exists) await prisma.project.create({ data: { name, slug, industry, summary, status: "DRAFT", technologies: [], images: [], outcomes: [] } });
  }

  console.log("Kiregha CMS seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
