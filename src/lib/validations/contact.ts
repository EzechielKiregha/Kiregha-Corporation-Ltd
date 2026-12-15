import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.email().max(254),
  companyName: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  projectType: z.enum([
    "New Product Development",
    "SaaS Development",
    "Web Development",
    "Mobile Application",
    "UI/UX Design",
    "AI & Automation",
    "Backend Systems",
    "Cloud & DevOps",
    "Consultation",
    "Other",
  ]),
  interestedElement: z.string().trim().max(160).optional().default(""),
  budget: z.string().trim().max(160).optional().default(""),
  description: z.string().trim().min(20).max(5000),
  preferredMethod: z.enum(["Email", "Phone", "Video call"]),
});
