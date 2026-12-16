import { redirect } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  const [publishedProjects, elementCount, enquiryCount, newEnquiryCount, draftPageCount] = await Promise.all([
    db.project.count({ where: { status: "PUBLISHED" } }),
    db.elementService.count(),
    db.contactSubmission.count(),
    db.contactSubmission.count({ where: { status: "NEW" } }),
    db.page.count({ where: { status: "DRAFT" } }),
  ]);

  return (
    <>
      <div className="admin-top">
        <div>
          <p style={{ color: "#667085", margin: 0 }}>Kiregha Corp CMS</p>
          <h1 style={{ margin: "6px 0" }}>Good to see you, {session.user.name ?? "Administrator"}.</h1>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat-card"><span>Published projects</span><strong>{publishedProjects}</strong></div>
        <div className="stat-card"><span>Service elements</span><strong>{elementCount}</strong></div>
        <div className="stat-card"><span>Enquiries · {newEnquiryCount} new</span><strong>{enquiryCount}</strong></div>
        <div className="stat-card"><span>Draft pages</span><strong>{draftPageCount}</strong></div>
      </div>
      <table className="admin-table">
        <thead><tr><th>Content area</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Pages</td><td>Editable sections and SEO</td><td><Link href="/admin/pages">Manage</Link></td></tr>
          <tr><td>Service elements</td><td>{elementCount} records</td><td><Link href="/admin/elements">Manage</Link></td></tr>
          <tr><td>Project portfolio</td><td>{publishedProjects} published</td><td><Link href="/admin/projects">Manage</Link></td></tr>
          <tr><td>Enquiries</td><td>{newEnquiryCount} need review</td><td><Link href="/admin/enquiries">Review</Link></td></tr>
        </tbody>
      </table>
    </>
  );
}
