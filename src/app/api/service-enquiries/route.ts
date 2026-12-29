import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createHash } from "node:crypto";
import { db } from "@/lib/db";

const submissions = new Map<string, number[]>();
const optionalText = z.preprocess((value) => typeof value === "string" && value.trim() === "" ? null : value, z.string().trim().max(160).nullable().optional());

const enquirySchema = z.object({
  offerId: z.string().min(1),
  fullName: z.string().trim().min(2).max(160),
  email: z.email(),
  phone: z.preprocess((value) => typeof value === "string" && value.trim() === "" ? null : value, z.string().trim().max(50).nullable().optional()),
  companyName: optionalText,
  projectDescription: z.string().trim().min(10).max(5000),
  expectedBudget: z.preprocess((value) => typeof value === "string" && value.trim() === "" ? null : value, z.string().trim().max(100).nullable().optional()),
  preferredMethod: z.enum(["Email", "WhatsApp", "Phone"]),
  website: z.string().max(0).optional(),
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ipHash = createHash("sha256").update(ip).digest("hex");
  const now = Date.now();
  const recent = (submissions.get(ipHash) ?? []).filter((time) => now - time < 15 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many enquiries have been submitted. Please try again later." }, { status: 429 });

  let input: z.infer<typeof enquirySchema>;
  try {
    input = enquirySchema.parse(body);
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ error: error.issues[0]?.message ?? "Please check your details." }, { status: 400 });
    throw error;
  }

  const offer = await db.serviceOffer.findFirst({ where: { id: input.offerId, status: "PUBLISHED", visible: true }, select: { id: true } });
  if (!offer) return NextResponse.json({ error: "The selected service is not available." }, { status: 404 });

  await db.serviceEnquiry.create({ data: { offerId: offer.id, fullName: input.fullName, email: input.email, phone: input.phone, companyName: input.companyName, projectDescription: input.projectDescription, expectedBudget: input.expectedBudget, preferredMethod: input.preferredMethod, ipHash } });
  recent.push(now);
  submissions.set(ipHash, recent);
  return NextResponse.json({ success: true });
}
