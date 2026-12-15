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
      type: z.enum(["Hero", "RichText", "Stats", "Marquee", "ElementGrid", "Process", "ProjectGrid", "FeatureGrid", "TeamGrid", "Testimonials", "CTA", "FAQ", "Contact"]),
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
    }).parse({
      label: text(data, "label"),
      href: text(data, "href"),
      position: text(data, "position") || "0",
      enabled: data.get("enabled") === "on",
      isCta: data.get("isCta") === "on",
    });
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
      role: z.string().trim().min(1).max(160),
      biography: z.string().max(3000).nullable(),
      imageUrl: z.string().url().nullable(),
      position: z.coerce.number().int().min(0),
      published: z.boolean(),
    }).parse({
      name: text(data, "name"),
      role: text(data, "role"),
      biography: optionalText(data, "biography"),
      imageUrl: optionalText(data, "imageUrl"),
      position: text(data, "position") || "0",
      published: data.get("published") === "on",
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
      contactPhone: z.string().max(50).nullable(),
      businessLocation: z.string().max(300).nullable(),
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
      contactPhone: optionalText(data, "contactPhone"),
      businessLocation: optionalText(data, "businessLocation"),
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
      case "page": await db.page.delete({ where: { id } }); break;
      case "section": await db.pageSection.delete({ where: { id } }); break;
      case "navigation": await db.navigationItem.delete({ where: { id } }); break;
      case "process": await db.processStep.delete({ where: { id } }); break;
      case "team": await db.teamMember.delete({ where: { id } }); break;
      case "testimonial": await db.testimonial.delete({ where: { id } }); break;
      case "faq": await db.fAQ.delete({ where: { id } }); break;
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
