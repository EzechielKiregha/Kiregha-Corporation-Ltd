import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { connection } from "next/server";

function csvCell(value: string | null | undefined) {
  return `"${(value ?? "").replaceAll("\"", "\"\"")}"`;
}

export async function GET() {
  try {
    await connection();
    await requireAdmin();
    const submissions = await db.contactSubmission.findMany({ orderBy: { createdAt: "desc" } });
    const header = [
      "Created at", "Name", "Email", "Company", "Phone", "Project type",
      "Interested element", "Budget", "Description", "Preferred method", "Status", "Internal notes",
    ];
    const rows = submissions.map((item) => [
      item.createdAt.toISOString(), item.fullName, item.email, item.companyName, item.phone,
      item.projectType, item.interestedElement, item.budget, item.description, item.preferredMethod,
      item.status, item.internalNotes,
    ]);
    const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="kiregha-enquiries.csv"',
        "Cache-Control": "no-store, private",
      },
    });
  } catch (error) {
    console.error("Enquiry export failed", error);
    return NextResponse.json({ error: "Administrator access is required." }, { status: 401 });
  }
}
