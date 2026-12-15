export type ElementRecord = {
  atomicNumber: number;
  symbol: string;
  elementName: string;
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  capabilities: string[];
  deliverables: string[];
  technologies: string[];
  projectExamples: string[];
  accent: string | null;
};

export const elements: ElementRecord[] = [
  {
    atomicNumber: 14,
    symbol: "Si",
    elementName: "Silicon",
    slug: "silicon",
    category: "Digital Platforms",
    title: "Web Platforms & SaaS Engineering",
    shortDescription: "Purpose-built platforms engineered for growth, adoption and long-term change.",
    detailedDescription: "We transform critical ideas into resilient web platforms and SaaS products, combining strong information architecture, thoughtful interfaces and dependable engineering.",
    capabilities: ["Corporate websites", "E-commerce platforms", "SaaS applications", "Enterprise portals", "Customer dashboards", "Multi-tenant applications", "Progressive Web Apps"],
    deliverables: ["Product architecture", "Responsive frontend", "API integration", "Deployment pipeline", "Operational documentation"],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Vercel"],
    projectExamples: ["USCOR Marketplace 2.0", "KAMEGA Shop"],
    accent: "#1682DB",
  },
  {
    atomicNumber: 26,
    symbol: "Fe",
    elementName: "Iron",
    slug: "iron",
    category: "Systems",
    title: "Backend & Systems Engineering",
    shortDescription: "Reliable services and integrations that become the backbone of digital operations.",
    detailedDescription: "We design secure, observable backend systems and integrations that keep business operations dependable from the first request to global scale.",
    capabilities: ["REST APIs", "GraphQL APIs", "Backend architecture", "Database design", "Business automation", "System integrations", "Distributed systems"],
    deliverables: ["Technical architecture", "API platform", "Data model", "Monitoring", "Reliability runbooks"],
    technologies: ["Node.js", "Prisma", "PostgreSQL", "Redis", "Docker"],
    projectExamples: ["Lachs Golden ERP", "URUTI Hub"],
    accent: "#D43C43",
  },
  {
    atomicNumber: 29,
    symbol: "Cu",
    elementName: "Copper",
    slug: "copper",
    category: "Experience",
    title: "Product Design & User Experience",
    shortDescription: "Clear, accessible experiences shaped around real people and measurable decisions.",
    detailedDescription: "We turn complex product requirements into intuitive journeys, coherent design systems and high-fidelity interactive experiences.",
    capabilities: ["UI/UX design", "Product research", "Wireframing", "Interactive prototypes", "Design systems", "Responsive interfaces", "Frontend engineering"],
    deliverables: ["Research synthesis", "User journeys", "Design system", "Interactive prototype", "Production UI"],
    technologies: ["Figma", "React", "TypeScript", "Motion", "Storybook"],
    projectExamples: ["USCOR Marketplace 2.0", "KAMEGA Shop"],
    accent: "#B96B43",
  },
  {
    atomicNumber: 79,
    symbol: "Au",
    elementName: "Gold",
    slug: "gold",
    category: "Intelligence",
    title: "Artificial Intelligence & Automation",
    shortDescription: "Practical intelligence embedded into workflows, products and decisions.",
    detailedDescription: "We introduce AI where it creates genuine operational value, with secure architecture, human oversight and measurable outcomes.",
    capabilities: ["AI integrations", "Intelligent workflows", "Business automation", "AI assistants", "Process optimization", "AI application development"],
    deliverables: ["Use-case discovery", "AI prototype", "Secure integration", "Evaluation framework", "Human-in-the-loop flow"],
    technologies: ["OpenAI", "Vector databases", "Python", "TypeScript", "Serverless"],
    projectExamples: [],
    accent: "#D8AE42",
  },
  {
    atomicNumber: 27,
    symbol: "Co",
    elementName: "Cobalt",
    slug: "cobalt",
    category: "Infrastructure",
    title: "Cloud & DevOps Engineering",
    shortDescription: "Secure delivery systems that make software faster to ship and safer to operate.",
    detailedDescription: "We build cloud foundations, deployment pipelines and operational safeguards that support confident release cycles and sustainable growth.",
    capabilities: ["Cloud infrastructure", "CI/CD pipelines", "Deployment automation", "Containerization", "Infrastructure monitoring", "Application scaling", "Cloud architecture"],
    deliverables: ["Cloud architecture", "Infrastructure as code", "CI/CD pipeline", "Observability", "Scaling plan"],
    technologies: ["Vercel", "Azure", "Docker", "GitHub Actions", "Terraform"],
    projectExamples: ["USCOR Marketplace 2.0"],
    accent: "#365CC5",
  },
  {
    atomicNumber: 47,
    symbol: "Ag",
    elementName: "Silver",
    slug: "silver",
    category: "Data",
    title: "Data Engineering & Integrations",
    shortDescription: "Connected data systems that turn fragmented signals into useful operational insight.",
    detailedDescription: "We connect platforms and transform data into dependable pipelines, dashboards and reporting systems your teams can trust.",
    capabilities: ["Data pipelines", "Analytics dashboards", "Data visualization", "Third-party integrations", "Reporting systems", "Data management"],
    deliverables: ["Integration map", "Data pipeline", "Analytics model", "Dashboard", "Data documentation"],
    technologies: ["PostgreSQL", "dbt", "Power BI", "Python", "REST APIs"],
    projectExamples: ["Lachs Golden ERP"],
    accent: "#A7B1C0",
  },
  {
    atomicNumber: 22,
    symbol: "Ti",
    elementName: "Titanium",
    slug: "titanium",
    category: "Reliability",
    title: "Security & Quality Engineering",
    shortDescription: "Engineering discipline that protects users, systems and business continuity.",
    detailedDescription: "We embed security and quality throughout delivery, using testing, threat-aware review and performance engineering to reduce avoidable risk.",
    capabilities: ["Application security", "Quality assurance", "Automated testing", "Performance optimization", "Security assessments", "Reliability engineering"],
    deliverables: ["Security review", "Test strategy", "Automated tests", "Performance report", "Remediation plan"],
    technologies: ["Playwright", "Vitest", "OWASP", "GitHub Actions", "K6"],
    projectExamples: [],
    accent: "#D8AE42",
  },
  {
    atomicNumber: 3,
    symbol: "Li",
    elementName: "Lithium",
    slug: "lithium",
    category: "Mobile",
    title: "Mobile & Cross-Platform Applications",
    shortDescription: "Connected mobile experiences that remain useful wherever work happens.",
    detailedDescription: "We build focused mobile applications and cross-platform products that connect people to real operational workflows.",
    capabilities: ["Mobile applications", "Cross-platform development", "API-connected platforms", "Offline-first experiences", "Mobile architecture"],
    deliverables: ["Mobile architecture", "Cross-platform app", "API integration", "Release configuration", "Store readiness"],
    technologies: ["React Native", "Expo", "TypeScript", "PostgreSQL", "Push notifications"],
    projectExamples: ["URUTI Hub"],
    accent: "#1682DB",
  },
];

export const processSteps = [
  { number: "01", title: "Discover & Understand", description: "We clarify the business, users, constraints and measure of success before a technical decision is made.", deliverables: ["Stakeholder interviews", "Requirements", "Success criteria"] },
  { number: "02", title: "Architect & Design", description: "We shape the architecture, data model, user journeys and technical direction into a buildable system.", deliverables: ["System architecture", "Experience prototypes", "Delivery roadmap"] },
  { number: "03", title: "Engineer & Validate", description: "We build in focused increments, testing and refining reliability, performance and usability as one discipline.", deliverables: ["Production increment", "Automated testing", "Deployment"] },
  { number: "04", title: "Evolve & Scale", description: "We operate, measure and improve the product as real usage reveals the next valuable investment.", deliverables: ["Observability", "Continuous improvement", "Scale planning"] },
];

export const projects = [
  { name: "USCOR Marketplace 2.0", slug: "uscor-marketplace-2", client: null, industry: "Digital Commerce", summary: "A draft case study reserved for a marketplace product approved by the administrator.", technologies: ["Next.js", "PostgreSQL"], status: "DRAFT", featured: true },
  { name: "KAMEGA Shop", slug: "kamega-shop", client: null, industry: "Retail", summary: "A draft commerce platform case study awaiting client-approved presentation details.", technologies: ["Commerce", "Integrations"], status: "DRAFT", featured: false },
  { name: "Lachs Golden ERP", slug: "lachs-golden-erp", client: null, industry: "Enterprise", summary: "A draft operations platform case study awaiting approved implementation information.", technologies: ["ERP", "Data"], status: "DRAFT", featured: false },
  { name: "URUTI Hub", slug: "uruti-hub", client: null, industry: "Mobile", summary: "A draft application case study awaiting owner-approved content and outcomes.", technologies: ["Mobile", "API"], status: "DRAFT", featured: false },
];
