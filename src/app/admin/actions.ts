"use server";

import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireAdmin, requireOwner } from "@/lib/permissions";
import type { AdminActionState } from "@/components/admin/action-form";

const slugSchema = z.string().trim().min(1).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const statusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
const contactStatusSchema = z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"]);
const publicHrefSchema = z.string().trim().min(1).max(500).refine((value) => {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}, "Use a site-relative path or an HTTPS URL.");

function text(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

function optionalText(data: FormData, key: string) {
  return text(data, key) || null;
}

function lines(data: FormData, key: string) {
  return text(data, key).split(/\r?\n/).map((value) => value.trim()).filter(Boolean);
}

async function record(actorId: string, action: string, entity: string, entityId?: string) {
  await db.auditLog.create({
    data: { userId: actorId, action, entity, entityId },
  });
}

async function execute(
  entity: string,
  action: () => Promise<string | void>,
  paths: string[] = ["/admin"],
): Promise<AdminActionState> {
  try {
    const actor = await requireAdmin();
    const result = await action();
    await record(actor.id, "UPDATE", entity, typeof result === "string" ? result : undefined);
    for (const path of paths) revalidatePath(path);
    return { success: "Changes saved." };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message ?? "Please check the form fields." };
    }
    console.error(`Admin ${entity} mutation failed`, error);
    return {
      error: error instanceof Error && error.message.includes("administrator")
        ? error.message
        : "The change could not be saved. Check the values and try again.",
    };
  }
}

export async function saveElementAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ElementService", async () => {
    const input = z.object({
      atomicNumber: z.coerce.number().int().positive(),
      symbol: z.string().trim().min(1).max(3),
      elementName: z.string().trim().min(1).max(80),
      slug: slugSchema,
      category: z.string().trim().min(1).max(100),
      title: z.string().trim().min(1).max(180),
      shortDescription: z.string().trim().min(1).max(500),
      detailedDescription: z.string().trim().min(1).max(5000),
      capabilities: z.array(z.string()),
      deliverables: z.array(z.string()),
      technologies: z.array(z.string()),
      projectExamples: z.array(z.string()),
      accent: z.string().trim().max(20).nullable(),
      position: z.coerce.number().int().min(0),
      featured: z.boolean(),
      visible: z.boolean(),
      status: statusSchema,
    }).parse({
      atomicNumber: text(data, "atomicNumber"),
      symbol: text(data, "symbol"),
      elementName: text(data, "elementName"),
      slug: text(data, "slug"),
      category: text(data, "category"),
      title: text(data, "title"),
      shortDescription: text(data, "shortDescription"),
      detailedDescription: text(data, "detailedDescription"),
      capabilities: lines(data, "capabilities"),
      deliverables: lines(data, "deliverables"),
      technologies: lines(data, "technologies"),
      projectExamples: lines(data, "projectExamples"),
      accent: optionalText(data, "accent"),
      position: text(data, "position") || "0",
      featured: data.get("featured") === "on",
      visible: data.get("visible") === "on",
      status: text(data, "status"),
    });
    const id = text(data, "id");
    const saved = id
      ? await db.elementService.update({ where: { id }, data: input })
      : await db.elementService.create({ data: input });
    return saved.id;
  }, ["/admin/elements", "/elements", `/elements/${text(data, "slug")}`]);
}

export async function saveProductAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("Product", async () => {
    const input = z.object({
      name: z.string().trim().min(1).max(160),
      slug: slugSchema,
      source: z.enum(["KIREGHA", "SPONSOR_COLLAB"]),
      category: z.string().nullable(),
      tagline: z.string().max(300).nullable(),
      summary: z.string().max(2000).nullable(),
      description: z.string().max(10000).nullable(),
      targetAudience: z.string().max(1000).nullable(),
      features: z.array(z.string()),
      benefits: z.array(z.string()),
      technologies: z.array(z.string()),
      partnerName: z.string().max(160).nullable(),
      partnerWebsite: publicHrefSchema.nullable(),
      relationshipLabel: z.string().max(300).nullable(),
      logoUrl: publicHrefSchema.nullable(),
      coverImageUrl: publicHrefSchema.nullable(),
      gallery: z.array(publicHrefSchema),
      productUrl: publicHrefSchema.nullable(),
      demoUrl: publicHrefSchema.nullable(),
      pricingLabel: z.string().max(200).nullable(),
      ctaLabel: z.string().max(100).nullable(),
      ctaUrl: publicHrefSchema.nullable(),
      status: statusSchema,
      visible: z.boolean(),
      featured: z.boolean(),
      position: z.coerce.number().int().min(0),
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
      ogImage: publicHrefSchema.nullable(),
      noIndex: z.boolean(),
    }).superRefine((value, ctx) => {
      if (value.source === "SPONSOR_COLLAB" && !value.partnerName) {
        ctx.addIssue({ code: "custom", message: "Sponsor and collaboration products require a partner name." });
      }
    }).parse({
      name: text(data, "name"),
      slug: text(data, "slug"),
      source: text(data, "source"),
      category: optionalText(data, "category"),
      tagline: optionalText(data, "tagline"),
      summary: optionalText(data, "summary"),
      description: optionalText(data, "description"),
      targetAudience: optionalText(data, "targetAudience"),
      features: lines(data, "features"),
      benefits: lines(data, "benefits"),
      technologies: lines(data, "technologies"),
      partnerName: optionalText(data, "partnerName"),
      partnerWebsite: optionalText(data, "partnerWebsite"),
      relationshipLabel: optionalText(data, "relationshipLabel"),
      logoUrl: optionalText(data, "logoUrl"),
      coverImageUrl: optionalText(data, "coverImageUrl"),
      gallery: lines(data, "gallery"),
      productUrl: optionalText(data, "productUrl"),
      demoUrl: optionalText(data, "demoUrl"),
      pricingLabel: optionalText(data, "pricingLabel"),
      ctaLabel: optionalText(data, "ctaLabel"),
      ctaUrl: optionalText(data, "ctaUrl"),
      status: text(data, "status"),
      visible: data.get("visible") === "on",
      featured: data.get("featured") === "on",
      position: text(data, "position") || "0",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      ogImage: optionalText(data, "ogImage"),
      noIndex: data.get("noIndex") === "on",
    });
    if (input.status === "PUBLISHED" && input.source === "SPONSOR_COLLAB" && (!input.partnerName || !input.partnerWebsite)) {
      throw new Error("Published sponsor and collaboration products require partner name and website.");
    }
    const id = text(data, "id");
    const saved = id ? await db.product.update({ where: { id }, data: input }) : await db.product.create({ data: input });
    return saved.id;
  }, ["/admin/products", "/products", "/products/sponsors-collabs", "/products/from-us", `/products/${text(data, "slug")}`]);
}

export async function saveJobAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("Job", async () => {
    const input = z.object({
      title: z.string().trim().min(1).max(180),
      slug: slugSchema,
      department: z.string().nullable(),
      positionLevel: z.string().nullable(),
      employmentType: z.string().nullable(),
      workplaceType: z.string().nullable(),
      location: z.string().nullable(),
      experienceLevel: z.string().nullable(),
      positionsAvailable: z.coerce.number().int().min(1).max(1000),
      summary: z.string().max(2000).nullable(),
      coverImageUrl: publicHrefSchema.nullable(),
      description: z.string().max(10000).nullable(),
      responsibilities: z.array(z.string()),
      requirements: z.array(z.string()),
      preferredQualifications: z.array(z.string()),
      skills: z.array(z.string()),
      benefits: z.array(z.string()),
      salaryRange: z.string().nullable(),
      applicationDeadline: z.date().nullable(),
      applicationEmail: z.email().nullable(),
      applicationUrl: publicHrefSchema.nullable(),
      applicationInstructions: z.string().max(3000).nullable(),
      status: z.enum(["DRAFT", "OPEN", "CLOSED", "ARCHIVED"]),
      featured: z.boolean(),
      position: z.coerce.number().int().min(0),
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
    }).superRefine((value, ctx) => {
      if (value.status === "OPEN") {
        if (!value.department || !value.summary || !value.description || value.responsibilities.length === 0 || value.requirements.length === 0) {
          ctx.addIssue({ code: "custom", message: "Open jobs require a department, summary, description, responsibilities and requirements." });
        }
        if (!value.applicationUrl && !value.applicationEmail) {
          ctx.addIssue({ code: "custom", message: "Open jobs require an application URL or email." });
        }
        if (value.applicationDeadline && value.applicationDeadline.getTime() < Date.now()) {
          ctx.addIssue({ code: "custom", message: "The application deadline cannot be in the past." });
        }
      }
    }).parse({
      title: text(data, "title"),
      slug: text(data, "slug"),
      department: optionalText(data, "department"),
      positionLevel: optionalText(data, "positionLevel"),
      employmentType: optionalText(data, "employmentType"),
      workplaceType: optionalText(data, "workplaceType"),
      location: optionalText(data, "location"),
      experienceLevel: optionalText(data, "experienceLevel"),
      positionsAvailable: text(data, "positionsAvailable") || "1",
      summary: optionalText(data, "summary"),
      coverImageUrl: optionalText(data, "coverImageUrl"),
      description: optionalText(data, "description"),
      responsibilities: lines(data, "responsibilities"),
      requirements: lines(data, "requirements"),
      preferredQualifications: lines(data, "preferredQualifications"),
      skills: lines(data, "skills"),
      benefits: lines(data, "benefits"),
      salaryRange: optionalText(data, "salaryRange"),
      applicationDeadline: optionalText(data, "applicationDeadline") ? new Date(text(data, "applicationDeadline")) : null,
      applicationEmail: optionalText(data, "applicationEmail"),
      applicationUrl: optionalText(data, "applicationUrl"),
      applicationInstructions: optionalText(data, "applicationInstructions"),
      status: text(data, "status"),
      featured: data.get("featured") === "on",
      position: text(data, "position") || "0",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
    });
    const id = text(data, "id");
    const saved = id ? await db.job.update({ where: { id }, data: input }) : await db.job.create({ data: input });
    return saved.id;
  }, ["/admin/jobs", "/dev-jobs", `/dev-jobs/${text(data, "slug")}`]);
}

export async function saveProjectAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("Project", async () => {
    const input = z.object({
      name: z.string().trim().min(1).max(160),
      slug: slugSchema,
      client: z.string().nullable(),
      industry: z.string().nullable(),
      summary: z.string().trim().min(1).max(2000),
      challenge: z.string().nullable(),
      solution: z.string().nullable(),
      implementation: z.string().nullable(),
      period: z.string().nullable(),
      role: z.string().nullable(),
      lifecycleStatus: z.enum(["LIVE", "DELIVERED", "IN_DEVELOPMENT", "ACADEMIC_PROTOTYPE", "ARCHIVED_PROJECT", "CONCEPT"]),
      engagementType: z.enum(["CLIENT_PROJECT", "COLLABORATIVE_PROJECT", "INDEPENDENT_PROJECT", "ACADEMIC_PROJECT", "ARCHIVED_PROJECT"]),
      context: z.string().nullable(),
      constraints: z.array(z.string()),
      responsibilities: z.array(z.string()),
      architecture: z.string().nullable(),
      decisions: z.any(),
      implementationSteps: z.array(z.string()),
      completedWork: z.array(z.string()),
      remainingWork: z.array(z.string()),
      lessons: z.array(z.string()),
      highlights: z.array(z.string()),
      githubUrl: publicHrefSchema.nullable(),
      coverImageUrl: publicHrefSchema.nullable(),
      gallery: z.array(publicHrefSchema),
      technologies: z.array(z.string()),
      images: z.array(publicHrefSchema),
      outcomes: z.array(z.string()),
      projectUrl: publicHrefSchema.nullable(),
      status: statusSchema,
      featured: z.boolean(),
      position: z.coerce.number().int().min(0),
      seoTitle: z.string().nullable(),
      seoDescription: z.string().nullable(),
      noIndex: z.boolean(),
      tagNames: z.array(z.string()),
    }).parse({
      name: text(data, "name"),
      slug: text(data, "slug"),
      client: optionalText(data, "client"),
      industry: optionalText(data, "industry"),
      summary: text(data, "summary"),
      challenge: optionalText(data, "challenge"),
      solution: optionalText(data, "solution"),
      implementation: optionalText(data, "implementation"),
      period: optionalText(data, "period"),
      role: optionalText(data, "role"),
      lifecycleStatus: text(data, "lifecycleStatus") || "CONCEPT",
      engagementType: text(data, "engagementType") || "INDEPENDENT_PROJECT",
      context: optionalText(data, "context"),
      constraints: lines(data, "constraints"),
      responsibilities: lines(data, "responsibilities"),
      architecture: optionalText(data, "architecture"),
      decisions: [],
      implementationSteps: lines(data, "implementationSteps"),
      completedWork: lines(data, "completedWork"),
      remainingWork: lines(data, "remainingWork"),
      lessons: lines(data, "lessons"),
      highlights: lines(data, "highlights"),
      githubUrl: optionalText(data, "githubUrl"),
      coverImageUrl: optionalText(data, "coverImageUrl"),
      gallery: lines(data, "gallery"),
      technologies: lines(data, "technologies"),
      images: lines(data, "images"),
      outcomes: lines(data, "outcomes"),
      projectUrl: optionalText(data, "projectUrl"),
      status: text(data, "status"),
      featured: data.get("featured") === "on",
      position: text(data, "position") || "0",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      noIndex: data.get("noIndex") === "on",
      tagNames: lines(data, "tags").map((tag) => tag.trim()).filter(Boolean),
    });
    const { tagNames, ...project } = input;
    const id = text(data, "id");
    const tags = {
      set: [],
      connectOrCreate: tagNames.map((name) => ({
        where: { name },
        create: { name },
      })),
    };
    const saved = id
      ? await db.project.update({ where: { id }, data: { ...project, tags } })
      : await db.project.create({ data: { ...project, tags } });
    return saved.id;
  }, ["/admin/projects", "/work", `/work/${text(data, "slug")}`]);
}

export async function savePageAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("Page", async () => {
    const input = z.object({
      title: z.string().trim().min(1).max(160),
      slug: slugSchema,
      description: z.string().max(2000).nullable(),
      status: statusSchema,
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
      canonicalUrl: publicHrefSchema.nullable(),
      ogImage: publicHrefSchema.nullable(),
      noIndex: z.boolean(),
    }).parse({
      title: text(data, "title"),
      slug: text(data, "slug"),
      description: optionalText(data, "description"),
      status: text(data, "status"),
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      canonicalUrl: optionalText(data, "canonicalUrl"),
      ogImage: optionalText(data, "ogImage"),
      noIndex: data.get("noIndex") === "on",
    });
    const id = text(data, "id");
    const page = id
      ? await db.page.update({ where: { id }, data: input })
      : await db.page.create({ data: input });
    return page.id;
  }, ["/admin/pages", "/", `/${text(data, "slug")}`]);
}

export async function savePageSectionAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("PageSection", async () => {
    const input = z.object({
      pageId: z.string().min(1),
      type: z.enum(["Hero", "RichText", "Stats", "Marquee", "ElementGrid", "Process", "ProjectGrid", "FeatureGrid", "TeamGrid", "Testimonials", "CTA", "FAQ", "Contact", "ProductGrid", "PartnerProductGrid", "CompanyProductGrid", "JobList"]),
      title: z.string().nullable(),
      eyebrow: z.string().max(120),
      heading: z.string().max(500),
      body: z.string().max(5000),
      ctaLabel: z.string().max(100),
      ctaHref: z.union([publicHrefSchema, z.literal("")]),
      secondaryCtaLabel: z.string().max(100),
      secondaryCtaHref: z.union([publicHrefSchema, z.literal("")]),
      enabled: z.boolean(),
      position: z.coerce.number().int().min(0),
    }).parse({
      pageId: text(data, "pageId"),
      type: text(data, "type"),
      title: optionalText(data, "title"),
      eyebrow: text(data, "eyebrow"),
      heading: text(data, "heading"),
      body: text(data, "body"),
      ctaLabel: text(data, "ctaLabel"),
      ctaHref: text(data, "ctaHref"),
      secondaryCtaLabel: text(data, "secondaryCtaLabel"),
      secondaryCtaHref: text(data, "secondaryCtaHref"),
      enabled: data.get("enabled") === "on",
      position: text(data, "position") || "0",
    });
    const content = {
      eyebrow: input.eyebrow,
      heading: input.heading,
      body: input.body,
      ctaLabel: input.ctaLabel,
      ctaHref: input.ctaHref,
      secondaryCtaLabel: input.secondaryCtaLabel,
      secondaryCtaHref: input.secondaryCtaHref,
    };
    const id = text(data, "id");
    const section = id
      ? await db.pageSection.update({ where: { id }, data: { ...input, content } })
      : await db.pageSection.create({ data: { ...input, content } });
    return section.id;
  }, ["/admin/pages", "/"]);
}

export async function saveNavigationAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("NavigationItem", async () => {
    const input = z.object({
      label: z.string().trim().min(1).max(80),
      href: publicHrefSchema,
      position: z.coerce.number().int().min(0),
      enabled: z.boolean(),
      isCta: z.boolean(),
      openInNewTab: z.boolean(),
      parentId: z.string().nullable(),
      icon: z.string().max(80).nullable(),
      description: z.string().max(300).nullable(),
    }).parse({
      label: text(data, "label"),
      href: text(data, "href"),
      position: text(data, "position") || "0",
      enabled: data.get("enabled") === "on",
      isCta: data.get("isCta") === "on",
      openInNewTab: data.get("openInNewTab") === "on",
      parentId: optionalText(data, "parentId"),
      icon: optionalText(data, "icon"),
      description: optionalText(data, "description"),
    });
    if (input.parentId) {
      const id = text(data, "id");
      if (id && input.parentId === id) throw new Error("A navigation item cannot be its own parent.");
      let currentId: string | null = input.parentId;
      let depth = 0;
      while (currentId && depth <= 3) {
        if (id && currentId === id) throw new Error("Circular navigation parent relationships are not allowed.");
        const parent: { parentId: string | null } | null = await db.navigationItem.findUnique({ where: { id: currentId }, select: { parentId: true } });
        currentId = parent?.parentId ?? null;
        depth += 1;
      }
      if (depth > 3) throw new Error("Navigation nesting is limited to three levels.");
    }
    const id = text(data, "id");
    const item = id
      ? await db.navigationItem.update({ where: { id }, data: input })
      : await db.navigationItem.create({ data: input });
    return item.id;
  }, ["/admin/navigation", "/"]);
}

export async function saveProcessStepAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ProcessStep", async () => {
    const input = z.object({
      number: z.string().trim().min(1).max(8),
      title: z.string().trim().min(1).max(160),
      description: z.string().trim().min(1).max(1500),
      deliverables: z.array(z.string()),
      icon: z.string().nullable(),
      position: z.coerce.number().int().min(0),
      enabled: z.boolean(),
    }).parse({
      number: text(data, "number"),
      title: text(data, "title"),
      description: text(data, "description"),
      deliverables: lines(data, "deliverables"),
      icon: optionalText(data, "icon"),
      position: text(data, "position") || "0",
      enabled: data.get("enabled") === "on",
    });
    const id = text(data, "id");
    const step = id
      ? await db.processStep.update({ where: { id }, data: input })
      : await db.processStep.create({ data: input });
    return step.id;
  }, ["/admin/process", "/process", "/"]);
}

export async function saveTeamMemberAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("TeamMember", async () => {
    const input = z.object({
      name: z.string().trim().min(1).max(160),
      slug: slugSchema.nullable(),
      role: z.string().trim().min(1).max(160),
      professionalHeadline: z.string().max(200).nullable(),
      shortBiography: z.string().max(700).nullable(),
      heroTitle: z.string().max(200).nullable(),
      heroSubtitle: z.string().max(500).nullable(),
      location: z.string().max(200).nullable(),
      availability: z.string().max(300).nullable(),
      coverImage: publicHrefSchema.nullable(),
      founder: z.boolean(),
      profileVisibility: z.boolean(),
      biography: z.string().max(3000).nullable(),
      imageUrl: publicHrefSchema.nullable(),
      position: z.coerce.number().int().min(0),
      published: z.boolean(),
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
      noIndex: z.boolean(),
    }).parse({
      name: text(data, "name"),
      slug: optionalText(data, "slug"),
      role: text(data, "role"),
      professionalHeadline: optionalText(data, "professionalHeadline"),
      shortBiography: optionalText(data, "shortBiography"),
      heroTitle: optionalText(data, "heroTitle"),
      heroSubtitle: optionalText(data, "heroSubtitle"),
      location: optionalText(data, "location"),
      availability: optionalText(data, "availability"),
      coverImage: optionalText(data, "coverImage"),
      founder: data.get("founder") === "on",
      profileVisibility: data.get("profileVisibility") === "on",
      biography: optionalText(data, "biography"),
      imageUrl: optionalText(data, "imageUrl"),
      position: text(data, "position") || "0",
      published: data.get("published") === "on",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      noIndex: data.get("noIndex") === "on",
    });
    const id = text(data, "id");
    const socials = Object.fromEntries(
      ["website", "linkedin", "github"].map((key) => [key, text(data, key)]).filter(([, value]) => value),
    );
    const member = id
      ? await db.teamMember.update({ where: { id }, data: { ...input, socials } })
      : await db.teamMember.create({ data: { ...input, socials } });
    return member.id;
  }, ["/admin/team", "/about"]);
}

export async function saveTestimonialAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("Testimonial", async () => {
    const input = z.object({
      quote: z.string().trim().min(1).max(2000),
      attribution: z.string().trim().min(1).max(160),
      position: z.string().nullable(),
      company: z.string().nullable(),
      published: z.boolean(),
    }).parse({
      quote: text(data, "quote"),
      attribution: text(data, "attribution"),
      position: optionalText(data, "position"),
      company: optionalText(data, "company"),
      published: data.get("published") === "on",
    });
    const id = text(data, "id");
    const item = id
      ? await db.testimonial.update({ where: { id }, data: input })
      : await db.testimonial.create({ data: input });
    return item.id;
  }, ["/admin/testimonials"]);
}

export async function saveFaqAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("FAQ", async () => {
    const input = z.object({
      question: z.string().trim().min(1).max(500),
      answer: z.string().trim().min(1).max(5000),
      position: z.coerce.number().int().min(0),
      published: z.boolean(),
    }).parse({
      question: text(data, "question"),
      answer: text(data, "answer"),
      position: text(data, "position") || "0",
      published: data.get("published") === "on",
    });
    const id = text(data, "id");
    const item = id
      ? await db.fAQ.update({ where: { id }, data: input })
      : await db.fAQ.create({ data: input });
    return item.id;
  }, ["/admin/faqs"]);
}

export async function saveSettingsAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("SiteSettings", async () => {
    const input = z.object({
      companyName: z.string().trim().min(1).max(160),
      logoUrl: publicHrefSchema.nullable(),
      faviconUrl: publicHrefSchema.nullable(),
      contactEmail: z.email().nullable(),
      companyEmail: z.email().nullable(),
      contactPhone: z.string().max(50).nullable(),
      companyWhatsApp: z.string().max(50).nullable(),
      companyPhone: z.string().max(50).nullable(),
      businessLocation: z.string().max(300).nullable(),
      companyLocation: z.string().max(300).nullable(),
      marketplaceCurrency: z.string().trim().length(3).regex(/^[A-Z]{3}$/),
      galleryEnable: z.boolean(),
      marketplaceEnable: z.boolean(),
      memberProfilesEnable: z.boolean(),
      contactInstructions: z.string().max(3000).nullable(),
      footerDescription: z.string().max(1000).nullable(),
      copyrightText: z.string().max(200).nullable(),
      globalSeoTitle: z.string().max(160).nullable(),
      globalSeoDescription: z.string().max(320).nullable(),
      defaultOgImage: publicHrefSchema.nullable(),
    }).parse({
      companyName: text(data, "companyName"),
      logoUrl: optionalText(data, "logoUrl"),
      faviconUrl: optionalText(data, "faviconUrl"),
      contactEmail: optionalText(data, "contactEmail"),
      companyEmail: optionalText(data, "companyEmail"),
      contactPhone: optionalText(data, "contactPhone"),
      companyWhatsApp: optionalText(data, "companyWhatsApp"),
      companyPhone: optionalText(data, "companyPhone"),
      businessLocation: optionalText(data, "businessLocation"),
      companyLocation: optionalText(data, "companyLocation"),
      marketplaceCurrency: text(data, "marketplaceCurrency") || "USD",
      galleryEnable: data.get("galleryEnable") === "on",
      marketplaceEnable: data.get("marketplaceEnable") === "on",
      memberProfilesEnable: data.get("memberProfilesEnable") === "on",
      contactInstructions: optionalText(data, "contactInstructions"),
      footerDescription: optionalText(data, "footerDescription"),
      copyrightText: optionalText(data, "copyrightText"),
      globalSeoTitle: optionalText(data, "globalSeoTitle"),
      globalSeoDescription: optionalText(data, "globalSeoDescription"),
      defaultOgImage: optionalText(data, "defaultOgImage"),
    });
    const socialLinksInput = z.object({
      linkedin: z.union([publicHrefSchema, z.literal("")]),
      instagram: z.union([publicHrefSchema, z.literal("")]),
      facebook: z.union([publicHrefSchema, z.literal("")]),
      x: z.union([publicHrefSchema, z.literal("")]),
      github: z.union([publicHrefSchema, z.literal("")]),
    }).parse({
      linkedin: text(data, "social_linkedin"),
      instagram: text(data, "social_instagram"),
      facebook: text(data, "social_facebook"),
      x: text(data, "social_x"),
      github: text(data, "social_github"),
    });
    const socialLinks = Object.fromEntries(Object.entries(socialLinksInput).filter(([, value]) => value));
    const id = text(data, "id");
    const settings = id
      ? await db.siteSettings.update({ where: { id }, data: { ...input, socialLinks } })
      : await db.siteSettings.create({ data: { ...input, socialLinks } });
    return settings.id;
  }, ["/admin/settings", "/", "/about", "/contact"]);
}

export async function saveGalleryCategoryAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("GalleryCategory", async () => {
    const input = z.object({
      name: z.string().trim().min(1).max(80),
      slug: slugSchema,
      position: z.coerce.number().int().min(0),
      enabled: z.boolean(),
    }).parse({ name: text(data, "name"), slug: text(data, "slug"), position: text(data, "position") || "0", enabled: data.get("enabled") === "on" });
    const id = text(data, "id");
    const saved = id ? await db.galleryCategory.update({ where: { id }, data: input }) : await db.galleryCategory.create({ data: input });
    return saved.id;
  }, ["/admin/gallery", "/gallery"]);
}

export async function saveGalleryAlbumAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("GalleryAlbum", async () => {
    const input = z.object({
      title: z.string().trim().min(1).max(180),
      slug: slugSchema,
      description: z.string().max(3000).nullable(),
      categoryId: z.string().nullable(),
      date: z.string().nullable(),
      location: z.string().max(200).nullable(),
      coverMediaAssetId: z.string().nullable(),
      featured: z.boolean(),
      status: statusSchema,
      visible: z.boolean(),
      position: z.coerce.number().int().min(0),
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
      noIndex: z.boolean(),
    }).parse({
      title: text(data, "title"),
      slug: text(data, "slug"),
      description: optionalText(data, "description"),
      categoryId: optionalText(data, "categoryId"),
      date: optionalText(data, "date"),
      location: optionalText(data, "location"),
      coverMediaAssetId: optionalText(data, "coverMediaAssetId"),
      featured: data.get("featured") === "on",
      status: text(data, "status"),
      visible: data.get("visible") === "on",
      position: text(data, "position") || "0",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      noIndex: data.get("noIndex") === "on",
    });
    const dataValues = { ...input, date: input.date ? new Date(input.date) : null };
    const id = text(data, "id");
    const saved = id ? await db.galleryAlbum.update({ where: { id }, data: dataValues }) : await db.galleryAlbum.create({ data: dataValues });
    return saved.id;
  }, ["/admin/gallery", "/gallery"]);
}

export async function saveGalleryItemAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("GalleryItem", async () => {
    const input = z.object({
      albumId: z.string().min(1),
      mediaAssetId: z.string().min(1),
      title: z.string().max(180).nullable(),
      caption: z.string().max(3000).nullable(),
      altText: z.string().max(500).nullable(),
      categoryId: z.string().nullable(),
      capturedAt: z.string().nullable(),
      featured: z.boolean(),
      published: z.boolean(),
      position: z.coerce.number().int().min(0),
      consentConfirmed: z.boolean(),
      rightsConfirmed: z.boolean(),
      projectId: z.string().nullable(),
    }).superRefine((value, ctx) => {
      if (value.published && (!value.consentConfirmed || !value.rightsConfirmed)) ctx.addIssue({ code: "custom", message: "Publishing requires confirmed consent and publication rights." });
    }).parse({
      albumId: text(data, "albumId"),
      mediaAssetId: text(data, "mediaAssetId"),
      title: optionalText(data, "title"),
      caption: optionalText(data, "caption"),
      altText: optionalText(data, "altText"),
      categoryId: optionalText(data, "categoryId"),
      capturedAt: optionalText(data, "capturedAt"),
      featured: data.get("featured") === "on",
      published: data.get("published") === "on",
      position: text(data, "position") || "0",
      consentConfirmed: data.get("consentConfirmed") === "on",
      rightsConfirmed: data.get("rightsConfirmed") === "on",
      projectId: optionalText(data, "projectId"),
    });
    const dataValues = { ...input, capturedAt: input.capturedAt ? new Date(input.capturedAt) : null };
    const id = text(data, "id");
    const saved = id ? await db.galleryItem.update({ where: { id }, data: dataValues }) : await db.galleryItem.create({ data: dataValues });
    const memberIds = data.getAll("memberIds").map((value) => String(value).trim()).filter(Boolean);
    await db.galleryItemMember.deleteMany({ where: { itemId: saved.id } });
    if (memberIds.length) {
      await db.galleryItemMember.createMany({ data: memberIds.map((memberId) => ({ itemId: saved.id, memberId })) });
    }
    return saved.id;
  }, ["/admin/gallery", "/gallery"]);
}

export async function savePaymentPlanAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ServicePaymentPlan", async () => {
    const input = z.object({
      name: z.string().trim().min(1).max(160),
      description: z.string().max(3000).nullable(),
      isDefault: z.boolean(),
      enabled: z.boolean(),
      position: z.coerce.number().int().min(0),
    }).parse({ name: text(data, "name"), description: optionalText(data, "description"), isDefault: data.get("isDefault") === "on", enabled: data.get("enabled") === "on", position: text(data, "position") || "0" });
    const id = text(data, "id");
    if (input.isDefault) await db.servicePaymentPlan.updateMany({ data: { isDefault: false } });
    const saved = id ? await db.servicePaymentPlan.update({ where: { id }, data: input }) : await db.servicePaymentPlan.create({ data: input });
    return saved.id;
  }, ["/admin/payments", "/marketplace"]);
}

export async function savePaymentMilestoneAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ServicePaymentMilestone", async () => {
    const input = z.object({
      paymentPlanId: z.string().min(1),
      label: z.string().trim().min(1).max(160),
      percentage: z.coerce.number().int().min(0).max(100),
      description: z.string().max(2000).nullable(),
      isConditionalDiscount: z.boolean(),
      conditionText: z.string().max(2000).nullable(),
      position: z.coerce.number().int().min(0),
    }).parse({
      paymentPlanId: text(data, "paymentPlanId"),
      label: text(data, "label"),
      percentage: text(data, "percentage"),
      description: optionalText(data, "description"),
      isConditionalDiscount: data.get("isConditionalDiscount") === "on",
      conditionText: optionalText(data, "conditionText"),
      position: text(data, "position") || "0",
    });
    const id = text(data, "id");
    const existing = await db.servicePaymentMilestone.findMany({ where: { paymentPlanId: input.paymentPlanId }, select: { id: true, percentage: true } });
    const total = existing.reduce((sum, milestone) => sum + (milestone.id === id ? 0 : milestone.percentage), 0) + input.percentage;
    if (total !== 100) throw new Error("Payment milestone percentages must total exactly 100%.");
    const saved = id ? await db.servicePaymentMilestone.update({ where: { id }, data: input }) : await db.servicePaymentMilestone.create({ data: input });
    return saved.id;
  }, ["/admin/payments", "/marketplace"]);
}

export async function saveMemberProfileRecordAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("MemberProfileRecord", async () => {
    const entity = text(data, "entity");
    const memberId = text(data, "memberId");
    if (!memberId) throw new Error("A team member is required.");
    const id = text(data, "id");
    let savedId = "";
    if (entity === "experience") {
      const input = z.object({ role: z.string().trim().min(1).max(160), organization: z.string().trim().min(1).max(160), location: z.string().max(200).nullable(), description: z.string().max(5000).nullable(), current: z.boolean(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ role: text(data, "role"), organization: text(data, "organization"), location: optionalText(data, "location"), description: optionalText(data, "description"), current: data.get("current") === "on", position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberExperience.update({ where: { id }, data: input }) : await db.memberExperience.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "education") {
      const input = z.object({ institution: z.string().trim().min(1).max(180), qualification: z.string().trim().min(1).max(180), period: z.string().max(100).nullable(), details: z.string().max(5000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ institution: text(data, "institution"), qualification: text(data, "qualification"), period: optionalText(data, "period"), details: optionalText(data, "details"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberEducation.update({ where: { id }, data: input }) : await db.memberEducation.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "certification") {
      const input = z.object({ name: z.string().trim().min(1).max(180), issuer: z.string().trim().min(1).max(180), credentialUrl: publicHrefSchema.nullable(), description: z.string().max(5000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ name: text(data, "name"), issuer: text(data, "issuer"), credentialUrl: optionalText(data, "credentialUrl"), description: optionalText(data, "description"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberCertification.update({ where: { id }, data: input }) : await db.memberCertification.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "milestone") {
      const input = z.object({ year: z.string().trim().min(1).max(30), title: z.string().trim().min(1).max(180), description: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ year: text(data, "year"), title: text(data, "title"), description: optionalText(data, "description"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberMilestone.update({ where: { id }, data: input }) : await db.memberMilestone.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "value") {
      const input = z.object({ title: z.string().trim().min(1).max(160), description: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ title: text(data, "title"), description: optionalText(data, "description"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberValue.update({ where: { id }, data: input }) : await db.memberValue.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "channel") {
      const input = z.object({ label: z.string().trim().min(1).max(100), url: publicHrefSchema, icon: z.string().max(80).nullable(), public: z.boolean(), position: z.coerce.number().int().min(0) }).parse({ label: text(data, "label"), url: text(data, "url"), icon: optionalText(data, "icon"), public: data.get("public") === "on", position: text(data, "position") || "0" });
      const saved = id ? await db.memberChannel.update({ where: { id }, data: input }) : await db.memberChannel.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else if (entity === "link") {
      const input = z.object({ label: z.string().trim().min(1).max(100), url: publicHrefSchema, position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ label: text(data, "label"), url: text(data, "url"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      const saved = id ? await db.memberLink.update({ where: { id }, data: input }) : await db.memberLink.create({ data: { ...input, memberId } }); savedId = saved.id;
    } else {
      throw new Error("Unknown member profile record type.");
    }
    return savedId;
  }, ["/admin/team", "/about"]);
}

export async function saveMemberExpertiseAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("MemberExpertise", async () => {
    const memberId = text(data, "memberId");
    const name = text(data, "name");
    if (!memberId || !name) throw new Error("A member and expertise name are required.");
    const expertise = await db.expertise.upsert({
      where: { name },
      update: { category: optionalText(data, "category"), description: optionalText(data, "description") },
      create: { name, category: optionalText(data, "category"), description: optionalText(data, "description") },
    });
    const input = z.object({ skillLevel: z.string().max(100).nullable(), description: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ skillLevel: optionalText(data, "skillLevel"), description: optionalText(data, "description"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
    await db.memberExpertise.upsert({
      where: { memberId_expertiseId: { memberId, expertiseId: expertise.id } },
      update: input,
      create: { ...input, memberId, expertiseId: expertise.id },
    });
    return `${memberId}:${expertise.id}`;
  }, ["/admin/team", "/about"]);
}

export async function saveMemberBookAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("MemberBook", async () => {
    const memberId = text(data, "memberId");
    const title = text(data, "title");
    const relationshipType = text(data, "relationshipType");
    if (!memberId || !title) throw new Error("A member and book title are required.");
    const author = optionalText(data, "author");
    const existingBook = await db.book.findFirst({ where: { title, author } });
    const book = existingBook
      ? await db.book.update({ where: { id: existingBook.id }, data: { coverUrl: optionalText(data, "coverUrl"), linkUrl: optionalText(data, "linkUrl"), isbn: optionalText(data, "isbn") } })
      : await db.book.create({ data: { title, author, coverUrl: optionalText(data, "coverUrl"), linkUrl: optionalText(data, "linkUrl"), isbn: optionalText(data, "isbn") } });
    const input = z.object({ relationshipType: z.enum(["READ", "AUTHORED", "RECOMMENDED"]), note: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ relationshipType, note: optionalText(data, "note"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
    await db.memberBook.upsert({
      where: { memberId_bookId_relationshipType: { memberId, bookId: book.id, relationshipType: input.relationshipType } },
      update: input,
      create: { ...input, memberId, bookId: book.id },
    });
    return `${memberId}:${book.id}:${input.relationshipType}`;
  }, ["/admin/team", "/about"]);
}

export async function saveMemberRelationshipAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("MemberRelationship", async () => {
    const memberId = text(data, "memberId");
    const entity = text(data, "entity");
    if (!memberId) throw new Error("A team member is required.");
    if (entity === "project") {
      const projectId = text(data, "projectId");
      const input = z.object({ contributionRole: z.string().max(160).nullable(), contributionDescription: z.string().max(3000).nullable(), featured: z.boolean(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ contributionRole: optionalText(data, "contributionRole"), contributionDescription: optionalText(data, "contributionDescription"), featured: data.get("featured") === "on", position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      await db.memberProject.upsert({ where: { memberId_projectId: { memberId, projectId } }, update: input, create: { ...input, memberId, projectId } });
      return `${memberId}:${projectId}`;
    }
    if (entity === "product") {
      const productId = text(data, "productId");
      const input = z.object({ relationshipType: z.string().trim().min(1).max(100), description: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ relationshipType: text(data, "relationshipType"), description: optionalText(data, "description"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      await db.memberProduct.upsert({ where: { memberId_productId: { memberId, productId } }, update: input, create: { ...input, memberId, productId } });
      return `${memberId}:${productId}`;
    }
    if (entity === "service") {
      const elementId = text(data, "elementId");
      const input = z.object({ contribution: z.string().max(3000).nullable(), position: z.coerce.number().int().min(0), visible: z.boolean() }).parse({ contribution: optionalText(data, "contribution"), position: text(data, "position") || "0", visible: data.get("visible") === "on" });
      await db.memberService.upsert({ where: { memberId_elementId: { memberId, elementId } }, update: input, create: { ...input, memberId, elementId } });
      return `${memberId}:${elementId}`;
    }
    throw new Error("Unknown member relationship type.");
  }, ["/admin/team", "/about"]);
}

export async function saveServiceOfferAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ServiceOffer", async () => {
    const decimal = (value: string) => value ? value : null;
    const input = z.object({
      title: z.string().trim().min(1).max(180),
      slug: slugSchema,
      elementServiceId: z.string().min(1),
      shortDescription: z.string().trim().min(1).max(500),
      description: z.string().max(10000).nullable(),
      scope: z.string().max(5000).nullable(),
      deliverables: z.array(z.string()),
      requirements: z.array(z.string()),
      process: z.array(z.string()),
      estimatedDuration: z.string().max(200).nullable(),
      category: z.string().max(100).nullable(),
      coverImage: publicHrefSchema.nullable(),
      currency: z.string().trim().length(3).regex(/^[A-Z]{3}$/),
      pricingMode: z.enum(["FIXED", "STARTING_AT", "RANGE", "REQUEST_QUOTE"]),
      priceAmount: z.string().nullable(),
      minimumPrice: z.string().nullable(),
      maximumPrice: z.string().nullable(),
      negotiability: z.enum(["NEGOTIABLE", "NON_NEGOTIABLE"]),
      featured: z.boolean(),
      status: statusSchema,
      visible: z.boolean(),
      position: z.coerce.number().int().min(0),
      seoTitle: z.string().max(160).nullable(),
      seoDescription: z.string().max(320).nullable(),
      noIndex: z.boolean(),
    }).superRefine((value, ctx) => {
      const toNumber = (item: string | null) => item ? Number(item) : null;
      const priceAmount = toNumber(value.priceAmount);
      const minimum = toNumber(value.minimumPrice);
      const maximum = toNumber(value.maximumPrice);
      if (value.pricingMode === "FIXED" && (!priceAmount || priceAmount <= 0)) ctx.addIssue({ code: "custom", message: "Fixed pricing requires a positive amount." });
      if (value.pricingMode === "STARTING_AT" && (!minimum || minimum <= 0)) ctx.addIssue({ code: "custom", message: "Starting-at pricing requires a positive minimum." });
      if (value.pricingMode === "RANGE" && (!minimum || !maximum || minimum <= 0 || maximum <= 0 || maximum < minimum)) ctx.addIssue({ code: "custom", message: "Range pricing requires a valid minimum and maximum." });
    }).parse({
      title: text(data, "title"),
      slug: text(data, "slug"),
      elementServiceId: text(data, "elementServiceId"),
      shortDescription: text(data, "shortDescription"),
      description: optionalText(data, "description"),
      scope: optionalText(data, "scope"),
      deliverables: lines(data, "deliverables"),
      requirements: lines(data, "requirements"),
      process: lines(data, "process"),
      estimatedDuration: optionalText(data, "estimatedDuration"),
      category: optionalText(data, "category"),
      coverImage: optionalText(data, "coverImage"),
      currency: text(data, "currency") || "USD",
      pricingMode: text(data, "pricingMode"),
      priceAmount: decimal(text(data, "priceAmount")),
      minimumPrice: decimal(text(data, "minimumPrice")),
      maximumPrice: decimal(text(data, "maximumPrice")),
      negotiability: text(data, "negotiability"),
      featured: data.get("featured") === "on",
      status: text(data, "status"),
      visible: data.get("visible") === "on",
      position: text(data, "position") || "0",
      seoTitle: optionalText(data, "seoTitle"),
      seoDescription: optionalText(data, "seoDescription"),
      noIndex: data.get("noIndex") === "on",
    });
    const id = text(data, "id");
    const { priceAmount, minimumPrice, maximumPrice, ...rest } = input;
    const values = {
      ...rest,
      priceAmount: priceAmount ? priceAmount : null,
      minimumPrice: minimumPrice ? minimumPrice : null,
      maximumPrice: maximumPrice ? maximumPrice : null,
    };
    const saved = id ? await db.serviceOffer.update({ where: { id }, data: values }) : await db.serviceOffer.create({ data: values });
    return saved.id;
  }, ["/admin/marketplace", "/marketplace"]);
}

export async function updateServiceEnquiryAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ServiceEnquiry", async () => {
    const input = z.object({
      id: z.string().min(1),
      status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED", "SPAM"]),
      internalNotes: z.string().max(5000),
    }).parse({ id: text(data, "id"), status: text(data, "status"), internalNotes: text(data, "internalNotes") });
    await db.serviceEnquiry.update({ where: { id: input.id }, data: { status: input.status, internalNotes: input.internalNotes } });
    return input.id;
  }, ["/admin/service-enquiries"]);
}

export async function updateEnquiryAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("ContactSubmission", async () => {
    const input = z.object({
      id: z.string().min(1),
      status: contactStatusSchema,
      internalNotes: z.string().max(5000),
    }).parse({
      id: text(data, "id"),
      status: text(data, "status"),
      internalNotes: text(data, "internalNotes"),
    });
    await db.contactSubmission.update({
      where: { id: input.id },
      data: { status: input.status, internalNotes: input.internalNotes },
    });
    return input.id;
  }, ["/admin/enquiries"]);
}

export async function deleteRecordAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute(text(data, "entity"), async () => {
    const entity = text(data, "entity");
    const id = text(data, "id");
    if (!id) throw new Error("A record id is required.");
    switch (entity) {
      case "element": await db.elementService.delete({ where: { id } }); break;
      case "project": await db.project.delete({ where: { id } }); break;
      case "product": await db.product.delete({ where: { id } }); break;
      case "job": await db.job.delete({ where: { id } }); break;
      case "page": await db.page.delete({ where: { id } }); break;
      case "section": await db.pageSection.delete({ where: { id } }); break;
      case "navigation": await db.navigationItem.delete({ where: { id } }); break;
      case "process": await db.processStep.delete({ where: { id } }); break;
      case "team": await db.teamMember.delete({ where: { id } }); break;
      case "testimonial": await db.testimonial.delete({ where: { id } }); break;
      case "faq": await db.fAQ.delete({ where: { id } }); break;
      case "service-offer": await db.serviceOffer.delete({ where: { id } }); break;
      case "gallery-album": await db.galleryAlbum.delete({ where: { id } }); break;
      case "gallery-item": await db.galleryItem.delete({ where: { id } }); break;
      case "gallery-category": await db.galleryCategory.delete({ where: { id } }); break;
      case "payment-plan": await db.servicePaymentPlan.delete({ where: { id } }); break;
      case "payment-milestone": await db.servicePaymentMilestone.delete({ where: { id } }); break;
      case "member-experience": await db.memberExperience.delete({ where: { id } }); break;
      case "member-education": await db.memberEducation.delete({ where: { id } }); break;
      case "member-certification": await db.memberCertification.delete({ where: { id } }); break;
      case "member-milestone": await db.memberMilestone.delete({ where: { id } }); break;
      case "member-value": await db.memberValue.delete({ where: { id } }); break;
      case "member-channel": await db.memberChannel.delete({ where: { id } }); break;
      case "member-link": await db.memberLink.delete({ where: { id } }); break;
      case "member-expertise": await db.memberExpertise.delete({ where: { id } }); break;
      case "media": {
        const asset = await db.mediaAsset.findUnique({ where: { id } });
        if (!asset) throw new Error("Media asset was not found.");
        await del(asset.url);
        await db.mediaAsset.delete({ where: { id } });
        break;
      }
      default: throw new Error("This record type cannot be deleted here.");
    }
    return id;
  }, ["/admin", "/admin/elements", "/admin/projects", "/admin/pages", "/admin/navigation", "/admin/process", "/admin/team", "/admin/testimonials", "/admin/faqs", "/elements", "/work", "/about"]);
}

export async function updateAdministratorRoleAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  try {
    const actor = await requireOwner();
    const input = z.object({
      id: z.string().min(1),
      role: z.enum(["OWNER", "EDITOR"]),
    }).parse({ id: text(data, "id"), role: text(data, "role") });
    const current = await db.user.findUnique({ where: { id: input.id }, select: { role: true } });
    if (!current) return { error: "Administrator account was not found." };
    if (current.role === "OWNER" && input.role !== "OWNER") {
      const ownerCount = await db.user.count({ where: { role: "OWNER" } });
      if (ownerCount <= 1) return { error: "The last owner cannot be demoted." };
    }
    const updated = await db.user.update({ where: { id: input.id }, data: { role: input.role } });
    await record(actor.id, "UPDATE_ROLE", "User", updated.id);
    revalidatePath("/admin/users");
    return { success: "Administrator role updated." };
  } catch (error) {
    if (error instanceof z.ZodError) return { error: error.issues[0]?.message ?? "Invalid role." };
    console.error("Admin role update failed", error);
    return { error: "Only an owner can update administrator roles." };
  }
}

export async function updateMediaAltAction(_: AdminActionState, data: FormData): Promise<AdminActionState> {
  return execute("MediaAsset", async () => {
    const input = z.object({
      id: z.string().min(1),
      altText: z.string().trim().min(1).max(300),
    }).parse({ id: text(data, "id"), altText: text(data, "altText") });
    const asset = await db.mediaAsset.update({ where: { id: input.id }, data: { altText: input.altText } });
    return asset.id;
  }, ["/admin/media"]);
}
