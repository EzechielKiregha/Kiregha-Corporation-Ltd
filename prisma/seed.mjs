import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { existsSync } from "node:fs";
import { join } from "node:path";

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
    { slug: "products", title: "Products", description: "Explore useful digital products created by Kiregha Corp and solutions shared through our partners.", status: "PUBLISHED" },
    { slug: "products/sponsors-collabs", title: "Sponsors & Collaborations", description: "Discover products and services offered by organizations we work with. Each listing clearly identifies its provider.", status: "PUBLISHED" },
    { slug: "products/from-us", title: "From Us", description: "Explore digital products developed by Kiregha Corp, what they do and who they are designed to help.", status: "PUBLISHED" },
    { slug: "dev-jobs", title: "Dev Jobs", description: "Find opportunities to work with Kiregha Corp. Read about the role, what the work involves, the skills needed and how to apply.", status: "PUBLISHED" },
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
    "products": [
      { type: "Hero", title: "Products hero", position: 0, content: { eyebrow: "PRODUCTS", heading: "Useful software, clearly identified.", body: "Explore useful digital products created by Kiregha Corp and solutions shared through our partners." } },
    ],
    "products/sponsors-collabs": [
      { type: "Hero", title: "Sponsor collaborations hero", position: 0, content: { eyebrow: "SPONSORS & COLLABORATIONS", heading: "Products shared through our partners.", body: "Discover products and services offered by organizations we work with. Every listing clearly identifies its provider." } },
    ],
    "products/from-us": [
      { type: "Hero", title: "From us hero", position: 0, content: { eyebrow: "FROM US", heading: "Digital products developed by Kiregha Corp.", body: "Explore digital products developed by Kiregha Corp, what they do and who they are designed to help." } },
    ],
    "dev-jobs": [
      { type: "Hero", title: "Dev jobs hero", position: 0, content: { eyebrow: "DEV JOBS", heading: "Work that makes technology useful.", body: "Find opportunities to work with Kiregha Corp. Read about the role, what the work involves, the skills needed and how to apply." } },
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
    { label: "Products", href: "/products", position: 3 },
    { label: "Dev Jobs", href: "/dev-jobs", position: 4 },
    { label: "Story", href: "/about", position: 5 },
    { label: "Gallery", href: "/gallery", position: 6 },
    { label: "Marketplace", href: "/marketplace", position: 7 },
    { label: "Start a project", href: "/contact", position: 8, isCta: true },
  ];
  for (const item of navigation) {
    const exists = await prisma.navigationItem.findFirst({ where: { href: item.href } });
    if (!exists) await prisma.navigationItem.create({ data: item });
    else if (item.label === "Gallery" || item.label === "Marketplace") {
      await prisma.navigationItem.update({ where: { id: exists.id }, data: { ...item, parentId: null, enabled: true, isCta: false } });
    }
    else if (["Products", "Dev Jobs"].includes(item.label) || item.isCta) {
      await prisma.navigationItem.update({ where: { id: exists.id }, data: item });
    }
  }

  const productsParent = await prisma.navigationItem.findFirst({ where: { href: "/products" } });
  if (productsParent) {
    for (const child of [
      { label: "From Sponsors & Collaborations", href: "/products/sponsors-collabs", position: 0 },
      { label: "From Us", href: "/products/from-us", position: 1 },
    ]) {
      const exists = await prisma.navigationItem.findFirst({ where: { href: child.href } });
      if (!exists) await prisma.navigationItem.create({ data: { ...child, parentId: productsParent.id, enabled: true } });
    }
  }

  const projectImage = (fileName) => fileName && existsSync(join(process.cwd(), "public", fileName)) ? `/${fileName}` : null;
  const projects = [
    { name: "USCOR Marketplace 2.0", slug: "uscor-marketplace-2", period: "November 2025 – Present", role: "Full-Stack Software Developer", lifecycleStatus: "LIVE", engagementType: "COLLABORATIVE_PROJECT", industry: "Commerce Platform", summary: "USCOR is a commerce and operations platform built around the needs of businesses that manage products, customers, orders, stores and point-of-sale activity. The platform combines a public-facing marketplace with the operational tools businesses need behind the scenes. It is deployed publicly, with some modules complete and others continuing through development.", challenge: "Businesses need connected tools for product catalogues, customers, orders, stores and POS activity instead of managing each operational workflow in isolation.", context: "Multi-store commerce and operations platform developed through the URUTI Hub engagement and continued as USCOR Marketplace 2.0.", constraints: ["Maintaining clear business and store boundaries across a multi-store system.", "Separating access by user type and role.", "Supporting POS workflows in environments with unreliable connectivity."], responsibilities: ["Next.js / React frontend development.", "NestJS GraphQL backend and API development.", "Product, inventory, order, business and store workflows.", "POS sales processing, shift management and receipt workflows.", "Authentication and role-based access control.", "Loyalty, KYC, account and payment-integration modules.", "Offline POS and synchronization workflows.", "Deployment, debugging, maintenance and technical decisions."], architecture: "Next.js / React frontend with a NestJS GraphQL backend, PostgreSQL database and Prisma data access layer. The application also uses Apollo tooling and client-side state/data-management tools for its commerce workflows.", decisions: [{ title: "Multi-store and role boundaries", detail: "The application is designed around businesses, stores and different user types. Store context and role-based permissions are important parts of how access to operational workflows is controlled." }, { title: "Connectivity-aware POS workflows", detail: "Offline POS and synchronization are treated as product requirements so sales workflows can account for unreliable connectivity." }], completedWork: ["Public marketplace deployment.", "Implemented commerce and business-operation modules.", "POS workflows including sales processing, shifts and receipts.", "Role-based access and account workflows.", "Offline POS and synchronization work."], remainingWork: ["Some platform modules remain under development.", "AI-POS is a future direction / concept and is not represented as a shipped capability."], lessons: ["Business software requires careful modelling of roles, stores and operational responsibilities, not only screens and CRUD endpoints.", "Connectivity constraints need to be considered in the design of POS workflows rather than added as an afterthought."], technologies: ["Next.js", "React", "TypeScript", "NestJS", "GraphQL", "Apollo", "PostgreSQL", "Prisma", "Zustand", "IndexedDB"], highlights: ["Multi-store commerce", "B2B workflows", "POS and receipts", "Role-based access", "Offline POS synchronization"], githubUrl: "https://github.com/EzechielKiregha/uscor-marketplace", projectUrl: "https://uscor-marketplace-2-0-front-ui.vercel.app/", coverImageUrl: projectImage("uscor.png"), featured: true, position: 0, tags: ["Commerce", "Marketplace", "Business Operations", "Point of Sale", "Offline Workflows"] },
    { name: "Lachs Golden ERP", slug: "lachs-golden-erp", period: "November 2024 – March 2025", role: "Full-Stack Developer", lifecycleStatus: "LIVE", engagementType: "CLIENT_PROJECT", industry: "ERP / Business Systems", summary: "A client business-management application that brings operational information and role-specific workflows into one system. The ERP has been delivered, deployed and used in the client's operations. Some requirements remain unfinished, and the application continues to receive maintenance and further development.", challenge: "The client needed a central application for managing business operations and giving different staff members access to the workflows relevant to their responsibilities.", context: "Client project for Lachs Golden, delivered as a business ERP and subsequently maintained.", responsibilities: ["Full-stack application development.", "Role-based application workflows for management, employees, accounting, HR and administrative users.", "Operational dashboards and reporting workflows.", "PDF report and document-generation workflows.", "Deployment, maintenance and continued development."], architecture: "Next.js application with Auth.js authentication, TanStack Query and Axios for data workflows, Prisma ORM and PostgreSQL. PDF reporting is handled through Puppeteer.", completedWork: ["Delivered and deployed application.", "Core role-specific business workflows used in client operations.", "Reporting and PDF document-generation capabilities."], remainingWork: ["Some client requirements remain unfinished and are handled through continued maintenance or further development."], technologies: ["Next.js", "TypeScript", "Auth.js", "TanStack Query", "Axios", "Prisma", "PostgreSQL", "Puppeteer", "Shadcn UI", "Tailwind CSS"], highlights: ["Client-delivered ERP", "Role-based workflows", "Operational reporting", "PDF report generation", "Ongoing maintenance"], githubUrl: "https://github.com/EzechielKiregha/Intelligent-ERP-System-for-Lachs-Golden.git", projectUrl: "https://intelligent-erp-system-for-lachs-go.vercel.app/", coverImageUrl: projectImage("inteligent-erp.png"), featured: true, position: 1, tags: ["ERP", "Business Management", "Reporting"] },
    { name: "KAMEGA Shop — BOUTIQUE KAMEGA", slug: "kamega-shop", period: "May – June 2026", role: "Full-Stack Developer", lifecycleStatus: "LIVE", engagementType: "CLIENT_PROJECT", industry: "Retail / E-commerce", summary: "A retail platform for BOUTIQUE KAMEGA that connects an online shop with the tools used to run in-store sales. The website is live and delivered to the business, with real users or transactions. Its POS, administration and reporting capabilities are implemented, while development continues.", challenge: "Online and in-store retail activity need to work together so the business can manage products, sales and customer activity through connected workflows.", context: "Retail e-commerce and POS for a clothing and footwear business.", responsibilities: ["Full-stack development across the storefront and back-office application.", "POS functionality and sales workflows.", "Order and receipt workflows.", "Administration and reporting functionality."], architecture: "Next.js and TypeScript application backed by PostgreSQL and Prisma, with client-side data fetching, state management and validation for retail workflows.", completedWork: ["Live online storefront delivered to the business.", "POS functionality implemented.", "Administration and reporting functionality implemented.", "Real users or transactions on the deployed platform."], remainingWork: ["Further development is ongoing."], technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Axios", "TanStack Query", "Zustand", "Zod", "Shadcn UI", "Tailwind CSS", "Vercel Blob"], highlights: ["Retail e-commerce", "Point of sale", "Order and receipt workflows", "Administration", "Reporting"], projectUrl: "https://kamega-shop.vercel.app/", coverImageUrl: projectImage("kamega-shop.png"), featured: true, position: 2, tags: ["Retail", "E-commerce", "Point of Sale"] },
    { name: "Beauty Nails Salon Management System", slug: "beauty-nails", period: "February 2025 – August 2026", role: "Full-Stack Developer", lifecycleStatus: "LIVE", engagementType: "CLIENT_PROJECT", industry: "Salon Management", summary: "A salon-management application developed as an AUCA academic project and for a salon client in Goma, DRC. The system supports the day-to-day work of a salon through service, appointment and role-specific management workflows. It has been delivered and is operational.", challenge: "A salon needs more than a simple booking page: its services, appointments, clients, workers and administrative tasks need to be managed as part of daily operations.", context: "AUCA academic project and client implementation for a salon in Goma, Democratic Republic of the Congo.", responsibilities: ["Full-stack application development and maintenance.", "Client, worker and administrator workflows.", "Salon services and appointment-management workflows."], architecture: "Next.js and TypeScript application using PostgreSQL and Prisma, with TanStack Query and Axios for application data workflows.", completedWork: ["Delivered salon-management application.", "Operational client, worker and administrator workflows.", "Service and appointment-management functionality."], technologies: ["Next.js", "TypeScript", "TanStack Query", "PostgreSQL", "Prisma", "Axios"], highlights: ["Salon operations", "Service management", "Appointment workflows", "Client and worker roles"], projectUrl: "http://beauty-nails-salon.vercel.app/", coverImageUrl: projectImage("beauty-nails.png"), featured: true, position: 3, tags: ["Salon Management", "Appointments", "Business Operations"] },
    { name: "K-Corp E-Learning Platform", slug: "k-corp-elearning", period: "Deployed 16 July 2024", role: "Sole Developer", lifecycleStatus: "LIVE", engagementType: "INDEPENDENT_PROJECT", industry: "E-learning / SaaS", summary: "A learning platform built to connect students, instructors and institutions. I developed and deployed the application as a solo developer, including subscription management and institution/student workflows. The site remains publicly accessible, although the project is no longer actively maintained.", challenge: "Connecting students, instructors and institutions through a learning platform with account privileges, course workflows and subscription management.", context: "ALX foundation / portfolio project; developed independently as the sole developer.", constraints: ["The project evolved from an initial Django setup to a Next.js, Prisma and PostgreSQL implementation."], responsibilities: ["Sole developer across the frontend and backend application.", "Authentication and account privileges.", "Subscription management and Stripe integration.", "Institution and student management workflows.", "Course management, learning progress and certification workflows."], architecture: "Next.js application with Prisma and PostgreSQL, Clerk authentication and Stripe subscription management.", decisions: [{ title: "Application and data-layer evolution", detail: "The project moved from an initial Django setup to a Next.js application using Prisma and PostgreSQL for its application data layer." }], completedWork: ["Course management.", "Learning progress tracking.", "Certification workflows.", "Institution and student management.", "Subscription management."], remainingWork: ["The platform remains accessible but is no longer actively maintained."], technologies: ["Next.js", "Stripe", "PostgreSQL", "Prisma", "Clerk"], highlights: ["Solo-developed platform", "Course management", "Institution and student workflows", "Subscription management"], githubUrl: "https://github.com/EzechielKiregha/k-corp-elearning", projectUrl: "https://k-corp-elearning.vercel.app/", coverImageUrl: projectImage("e-learning.png"), featured: true, position: 4, tags: ["Education", "E-learning", "Subscriptions"] },
    { name: "GalacTicket", slug: "galacticket", period: "2023", role: "Backend Developer", lifecycleStatus: "ACADEMIC_PROTOTYPE", engagementType: "ACADEMIC_PROJECT", industry: "Academic Project", summary: "An event-ticketing and management project exploring ticket sales, seat selection, QR-code validation and event-capacity workflows.", context: "Earlier academic software project.", technologies: ["Spring Boot", "Node.js", "PostgreSQL", "Motion", "MTN"], highlights: ["QR-code validation", "Seat selection", "Event capacity"], githubUrl: "https://github.com/EzechielKiregha/GalacTicket-UI.git", featured: false, position: 5, tags: ["Tickets", "Events", "Academic"] },
    { name: "Empower Your Mind", slug: "empower-your-mind", period: "2023", role: "Full-Stack Developer", lifecycleStatus: "ARCHIVED_PROJECT", engagementType: "ARCHIVED_PROJECT", industry: "Wellbeing Platform Prototype", summary: "An earlier wellbeing and mental-health consultation platform concept exploring access to support, therapist-related workflows and a supportive online community. It is presented as a software project, not as a clinically validated health product or diagnostic tool.", context: "Earlier project retained in the portfolio archive.", technologies: ["Spring Boot", "Next.js", "TypeScript", "MySQL", "React", "Docker"], highlights: ["Consultation workflows", "Wellbeing support concept", "Web application"], githubUrl: "https://github.com/EzechielKiregha/Mental-health-consultation-system.git", projectUrl: "https://mental-health-consultation-system.vercel.app/", coverImageUrl: projectImage("mental-health.png"), featured: false, position: 6, tags: ["Wellbeing", "Archived", "Prototype"] },
    { name: "Travel Management System", slug: "travel-management", period: "Earlier academic project", role: "Backend Developer", lifecycleStatus: "ACADEMIC_PROTOTYPE", engagementType: "ACADEMIC_PROJECT", industry: "Academic Project", summary: "An academic travel-management application exploring booking, expense tracking and approval workflows.", context: "Earlier academic software project.", technologies: ["Java", "Swing", "PostgreSQL"], highlights: ["Travel booking", "Expense tracking", "Approval workflows"], githubUrl: "https://github.com/EzechielKiregha/TravelMngtClient24673.git", featured: false, position: 7, tags: ["Travel", "Academic", "Bookings"] },
    { name: "Airbnb Clone", slug: "airbnb-clone", period: "2022", role: "Full-Stack Developer", lifecycleStatus: "ACADEMIC_PROTOTYPE", engagementType: "ACADEMIC_PROJECT", industry: "Marketplace", summary: "A full-stack property-rental application built as an early project, with property listings, booking workflows and host-facing functionality.", context: "Earlier academic software project.", technologies: ["Python", "Flask", "JavaScript", "jQuery", "FileStorage", "DBStorage"], highlights: ["Property listings", "Booking workflows", "Host management"], githubUrl: "https://github.com/EzechielKiregha/AirBnB_clone_v4.git", featured: false, position: 8, tags: ["Property Rental", "Marketplace", "Academic"] },
    { name: "Smart Home Energy System", slug: "smart-home-energy-system", period: "Earlier project", role: "Project archive entry", lifecycleStatus: "ARCHIVED_PROJECT", engagementType: "ARCHIVED_PROJECT", industry: "Project Archive", summary: "An earlier project from my development journey, retained in the archive. The public entry is intentionally limited to the project name rather than claiming features or technical details that are not documented here.", context: "Earlier project retained in the portfolio archive.", technologies: [], highlights: [], featured: false, position: 9, tags: ["Smart Home", "Archived"] },
  ];

  const placeholderSummaries = new Set([
    "A draft marketplace case study pending client-approved presentation details.",
    "A draft commerce case study pending approved client information.",
    "A draft operations case study pending approved implementation information.",
    "A draft application case study pending owner-approved content.",
  ]);
  for (const project of projects) {
    const existing = await prisma.project.findUnique({ where: { slug: project.slug }, include: { tags: true } });
    const { tags, ...projectData } = project;
    if (!existing) {
      await prisma.project.create({ data: { ...projectData, status: "PUBLISHED", implementation: projectData.completedWork ? projectData.completedWork.join("\n") : null, images: projectData.coverImageUrl ? [projectData.coverImageUrl] : [], gallery: [], outcomes: [], tags: { connectOrCreate: tags.map((name) => ({ where: { name }, create: { name } })) } } });
    } else if (placeholderSummaries.has(existing.summary)) {
      await prisma.project.update({ where: { id: existing.id }, data: { ...projectData, status: "PUBLISHED", implementation: projectData.completedWork ? projectData.completedWork.join("\n") : null, images: projectData.coverImageUrl ? [projectData.coverImageUrl] : [], gallery: [], outcomes: [], tags: { set: [], connectOrCreate: tags.map((name) => ({ where: { name }, create: { name } })) } } });
    }
  }

  const uruti = await prisma.project.findFirst({ where: { slug: "uruti-hub" } });
  if (uruti) {
    await prisma.project.update({ where: { id: uruti.id }, data: { status: "ARCHIVED", lifecycleStatus: "ARCHIVED_PROJECT", engagementType: "ARCHIVED_PROJECT" } });
  }

  const products = [];
  for (const product of products) {
    const existing = await prisma.product.findUnique({ where: { slug: product.slug } });
    if (!existing) await prisma.product.create({ data: product });
  }

  const jobs = [];
  for (const job of jobs) {
    const existing = await prisma.job.findUnique({ where: { slug: job.slug } });
    if (!existing) await prisma.job.create({ data: job });
  }

  await prisma.siteSettings.upsert({
    where: { id: "kiregha-default" },
    update: {
      companyEmail: "kireghacorp@gmail.com",
      marketplaceCurrency: "USD",
      galleryEnable: true,
      marketplaceEnable: true,
      memberProfilesEnable: true,
    },
    create: {
      id: "kiregha-default",
      companyName: "KIREGHA CORP",
      companyEmail: "kireghacorp@gmail.com",
      marketplaceCurrency: "USD",
      galleryEnable: true,
      marketplaceEnable: true,
      memberProfilesEnable: true,
    },
  });

  const founder = await prisma.teamMember.upsert({
    where: { slug: "kambale-kiregha-ezechiel" },
    update: {},
    create: {
      name: "Kambale Kiregha Ezéchiel",
      slug: "kambale-kiregha-ezechiel",
      role: "Founder",
      professionalHeadline: "Software Engineer · Backend & Full-Stack Systems",
      shortBiography: "I build full-stack business applications, with a particular focus on backend systems, commerce workflows and the software that helps teams manage day-to-day operations.",
      heroTitle: "Kambale Kiregha Ezéchiel",
      heroSubtitle: "Software engineering for connected, dependable business systems.",
      biography: "A problem I keep returning to is how a business manages its everyday work. I enjoy turning disconnected workflows into software that people can actually use and that another developer can maintain.",
      location: "Kigali, Rwanda",
      availability: "Open to backend and full-stack engineering roles, remote opportunities, and selected freelance or contract projects.",
      founder: true,
      profileVisibility: true,
      published: true,
      position: 0,
      socials: {
        github: "https://github.com/EzechielKiregha",
        linkedin: "https://www.linkedin.com/in/kambale-kiregha-125a60264/",
      },
    },
  });

  const memberPages = [
    { pageType: "PROFILE", title: `${founder.name} — Profile`, introduction: founder.shortBiography },
    { pageType: "BIO", title: `${founder.name} — Biography`, introduction: founder.biography },
    { pageType: "PORTFOLIO", title: `${founder.name} — Portfolio`, introduction: "Selected work and professional contributions." },
    { pageType: "CONTACT", title: `Contact ${founder.name}`, introduction: "Professional collaboration and project enquiries." },
  ];
  for (const page of memberPages) {
    await prisma.teamMemberPage.upsert({
      where: { teamMemberId_pageType: { teamMemberId: founder.id, pageType: page.pageType } },
      update: {},
      create: { teamMemberId: founder.id, pageType: page.pageType, title: page.title, introduction: page.introduction, status: "PUBLISHED" },
    });
  }

  for (const [position, record] of [
    ["2021", "Building the foundations", "Learning programming fundamentals and developing the habit of turning what I learned into working applications."],
    ["2022", "University and application development", "Began Information Technology studies at Adventist University of Central Africa and worked on application-development projects."],
    ["2023", "Academic projects and broader engineering practice", "Worked on GalacTicket and Empower Your Mind, expanding backend and user-facing product experience."],
    ["2024", "Training and a deployed learning platform", "Completed the ALX Africa Software Engineering programme and deployed K-Corp E-Learning."],
    ["2025", "Professional product engineering", "Worked with URUTI Hub across USCOR commerce, POS and synchronization workflows."],
    ["2026", "Business systems and product engineering", "Continued USCOR and worked on business applications including Lachs Golden ERP and KAMEGA Shop."],
  ].entries()) {
    const existing = await prisma.memberMilestone.findFirst({ where: { memberId: founder.id, year: record[0], title: record[1] } });
    if (!existing) {
      await prisma.memberMilestone.create({ data: { memberId: founder.id, year: record[0], title: record[1], description: record[2], position, visible: true } });
    }
  }

  const educations = [
    { institution: "Adventist University of Central Africa (AUCA)", qualification: "BSc Information Technology — Software Engineering", period: "2022 – 2026", details: "Degree completion and formal graduation pending; not presented as a completed degree." },
    { institution: "ALX Africa", qualification: "Software Engineering — Backend Specialization", period: "2024", details: "Completed in November 2024." },
    { institution: "Institut Kambali", qualification: "Baccalauréat Commerciale et Gestion (Informatique)", period: "2020", details: "Completed in Butembo, North Kivu, DRC." },
  ];
  for (let position = 0; position < educations.length; position += 1) {
    const record = educations[position];
    const existing = await prisma.memberEducation.findFirst({ where: { memberId: founder.id, institution: record.institution, qualification: record.qualification } });
    if (!existing) await prisma.memberEducation.create({ data: { ...record, memberId: founder.id, position, visible: true } });
  }

  const certifications = [
    { name: "Software Engineering — Backend Specialization", issuer: "ALX Africa", credentialUrl: "https://raw.githubusercontent.com/EzechielKiregha/EzechielKiregha/refs/heads/main/portfolio-assets/certifications/alx.jfif", description: "Completed in November 2024." },
    { name: "Cisco Networking Academy", issuer: "Cisco Networking Academy", credentialUrl: "https://raw.githubusercontent.com/EzechielKiregha/EzechielKiregha/refs/heads/main/portfolio-assets/certifications/net-acad.png", description: "Foundational networking studies." },
    { name: "DevOps Training", issuer: "Adventist University of Central Africa", credentialUrl: "https://raw.githubusercontent.com/EzechielKiregha/EzechielKiregha/refs/heads/main/portfolio-assets/certifications/internet-society.png", description: "Additional technical training in DevOps." },
  ];
  for (let position = 0; position < certifications.length; position += 1) {
    const record = certifications[position];
    const existing = await prisma.memberCertification.findFirst({ where: { memberId: founder.id, name: record.name, issuer: record.issuer } });
    if (!existing) await prisma.memberCertification.create({ data: { ...record, memberId: founder.id, position, visible: true } });
  }

  const experiences = [
    { role: "Software Developer Intern", organization: "URUTI Hub", location: "Kigali, Rwanda", current: false, description: "Contributed to commerce and point-of-sale software from June through October 2025.", position: 0 },
    { role: "Founder", organization: "Kiregha Corporation", location: "Kigali, Rwanda", current: true, description: "Founded a technology and entrepreneurship initiative; the initiative is currently on hold.", position: 1 },
  ];
  for (const experience of experiences) {
    const existing = await prisma.memberExperience.findFirst({ where: { memberId: founder.id, role: experience.role, organization: experience.organization } });
    if (!existing) await prisma.memberExperience.create({ data: { ...experience, memberId: founder.id, visible: true } });
  }

  for (const slug of ["uscor-marketplace-2", "lachs-golden-erp", "kamega-shop", "beauty-nails", "k-corp-elearning"]) {
    const project = await prisma.project.findUnique({ where: { slug } });
    if (project) await prisma.memberProject.upsert({
      where: { memberId_projectId: { memberId: founder.id, projectId: project.id } },
      update: {},
      create: { memberId: founder.id, projectId: project.id, contributionRole: project.role, position: project.position, visible: true },
    });
  }

  for (const category of [
    { name: "Events", slug: "events", position: 0 },
    { name: "Conferences", slug: "conferences", position: 1 },
    { name: "Workshops", slug: "workshops", position: 2 },
    { name: "Projects", slug: "projects", position: 3 },
    { name: "Team", slug: "team", position: 4 },
    { name: "Community", slug: "community", position: 5 },
    { name: "Other", slug: "other", position: 6 },
  ]) {
    await prisma.galleryCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: { ...category, enabled: true },
    });
  }

  const standardPlan = await prisma.servicePaymentPlan.upsert({
    where: { id: "kiregha-standard-payment-plan" },
    update: {},
    create: {
      id: "kiregha-standard-payment-plan",
      name: "Standard project payment arrangement",
      description: "50% upfront, 30% during the project, 10% on delivery after testing, and a conditional 10% loyalty discount.",
      isDefault: true,
      enabled: true,
      position: 0,
    },
  });
  const milestones = [
    { label: "Upfront", percentage: 50, description: "Paid before work begins.", position: 0 },
    { label: "During the project", percentage: 30, description: "Paid during the agreed project period.", position: 1 },
    { label: "Delivery after testing", percentage: 10, description: "Paid on delivery after testing.", position: 2 },
    { label: "Conditional loyalty discount", percentage: 10, description: "This 10% is waived only if the customer claims it before the last payment. Otherwise it remains payable with the last payment.", isConditionalDiscount: true, conditionText: "Waived only when claimed before the last payment; otherwise payable with the last payment.", position: 3 },
  ];
  for (const milestone of milestones) {
    const existing = await prisma.servicePaymentMilestone.findFirst({ where: { paymentPlanId: standardPlan.id, label: milestone.label } });
    if (!existing) await prisma.servicePaymentMilestone.create({ data: { ...milestone, paymentPlanId: standardPlan.id } });
  }

  for (let position = 0; position < elements.length; position += 1) {
    const element = elements[position];
    const existingElement = await prisma.elementService.findUnique({ where: { slug: element.slug } });
    if (!existingElement) continue;
    const existingOffer = await prisma.serviceOffer.findFirst({ where: { elementServiceId: existingElement.id } });
    if (!existingOffer) {
      await prisma.serviceOffer.create({
        data: {
          title: existingElement.title,
          slug: `${element.slug}-service`,
          elementServiceId: existingElement.id,
          shortDescription: existingElement.shortDescription,
          description: existingElement.detailedDescription,
          deliverables: existingElement.deliverables,
          requirements: [],
          process: [],
          category: existingElement.category,
          currency: "USD",
          pricingMode: "REQUEST_QUOTE",
          negotiability: "NEGOTIABLE",
          status: "DRAFT",
          visible: false,
          position,
          paymentPlans: { connect: { id: standardPlan.id } },
        },
      });
    }
  }

  for (const [slug, title, description] of [
    ["gallery", "Gallery", "The Kiregha Corp visual archive."],
    ["marketplace", "Marketplace", "Professional services offered by Kiregha Corp."],
  ]) {
    const page = await prisma.page.findUnique({ where: { slug } });
    if (!page) await prisma.page.create({ data: { slug, title, description, status: "PUBLISHED" } });
  }

  console.log("Kiregha CMS seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
