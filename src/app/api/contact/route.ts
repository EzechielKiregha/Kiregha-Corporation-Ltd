import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

const attempts = new Map<string, { count: number; expires: number }>();

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const bucket = attempts.get(ip);
  if (!bucket || bucket.expires < now) {
    attempts.set(ip, { count: 1, expires: now + 10 * 60 * 1000 });
  } else if (bucket.count >= 5) {
    return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 });
  } else {
    bucket.count += 1;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete all required fields correctly.", issues: parsed.error.flatten() }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "The enquiry system is not configured. Set DATABASE_URL before production use." }, { status: 503 });
  }

  try {
    const { db } = await import("@/lib/db");
    await db.contactSubmission.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        companyName: parsed.data.companyName || null,
        phone: parsed.data.phone || null,
        projectType: parsed.data.projectType,
        interestedElement: parsed.data.interestedElement || null,
        budget: parsed.data.budget || null,
        description: parsed.data.description,
        preferredMethod: parsed.data.preferredMethod,
      },
    });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json({ error: "The enquiry could not be saved." }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
