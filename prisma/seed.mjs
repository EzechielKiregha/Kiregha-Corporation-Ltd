import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const elements = [
  [14, "Si", "Silicon", "silicon", "Digital Platforms", "Web Platforms & SaaS Engineering", "Purpose-built platforms engineered for growth, adoption and long-term change.", "#1682DB"],
  [26, "Fe", "Iron", "iron", "Systems", "Backend & Systems Engineering", "Reliable services and integrations that become the backbone of digital operations.", "#D43C43"],
  [29, "Cu", "Copper", "copper", "Experience", "Product Design & User Experience", "Clear, accessible experiences shaped around real people and measurable decisions.", "#B96B43"],
  [79, "Au", "Gold", "gold", "Intelligence", "Artificial Intelligence & Automation", "Practical intelligence embedded into workflows, products and decisions.", "#D8AE42"],
  [27, "Co", "Cobalt", "cobalt", "Infrastructure", "Cloud & DevOps Engineering", "Secure delivery systems that make software faster to ship and safer to operate.", "#365CC5"],
  [47, "Ag", "Silver", "silver", "Data", "Data Engineering & Integrations", "Connected data systems that turn fragmented signals into useful operational insight.", "#A7B1C0"],
  [22, "Ti", "Titanium", "titanium", "Reliability", "Security & Quality Engineering", "Engineering discipline that protects users, systems and business continuity.", "#D8AE42"],
  [3, "Li", "Lithium", "lithium", "Mobile", "Mobile & Cross-Platform Applications", "Connected mobile experiences that remain useful wherever work happens.", "#1682DB"],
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
    const [atomicNumber, symbol, elementName, slug, category, title, shortDescription, accent] = elements[position];
    await prisma.elementService.upsert({
      where: { slug },
      update: { atomicNumber, symbol, elementName, category, title, shortDescription, detailedDescription: shortDescription, accent, position, visible: true },
      create: {
        atomicNumber, symbol, elementName, slug, category, title, shortDescription,
        detailedDescription: shortDescription,
        capabilities: [],
        deliverables: [],
        technologies: [],
        projectExamples: [],
        accent,
        position,
        status: "PUBLISHED",
        visible: true,
      },
    });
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

  console.log("Kiregha CMS seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
