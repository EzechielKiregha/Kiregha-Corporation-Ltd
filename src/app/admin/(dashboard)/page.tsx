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
  const [publishedProjects, elementCount, enquiryCount, newEnquiryCount, draftPageCount, publishedProducts, openJobs] = await Promise.all([
    db.project.count({ where: { status: "PUBLISHED" } }),
    db.elementService.count(),
    db.contactSubmission.count(),
    db.contactSubmission.count({ where: { status: "NEW" } }),
    db.page.count({ where: { status: "DRAFT" } }),
    db.product.count({ where: { status: "PUBLISHED", visible: true } }),
    db.job.count({ where: { status: "OPEN", OR: [{ applicationDeadline: null }, { applicationDeadline: { gte: new Date() } }] } }),
  ]);

  return (
    <>
      <section className="admin-dashboard-hero"><div className="admin-top"><div><p className="admin-eyebrow">Kiregha Corp CMS · Overview</p><h1>Good to see you, {session.user.name ?? "Administrator"}.</h1><p className="admin-description">Your content workspace at a glance. Manage the information visitors see and keep it accurate.</p></div></div></section>
      <div className="stat-grid">
        <div className="stat-card"><span>Published projects</span><strong>{publishedProjects}</strong></div>
        <div className="stat-card"><span>Service elements</span><strong>{elementCount}</strong></div>
        <div className="stat-card"><span>Enquiries · {newEnquiryCount} new</span><strong>{enquiryCount}</strong></div>
        <div className="stat-card"><span>Draft pages</span><strong>{draftPageCount}</strong></div>
        <div className="stat-card"><span>Published products</span><strong>{publishedProducts}</strong></div>
        <div className="stat-card"><span>Open vacancies</span><strong>{openJobs}</strong></div>
      </div>
      <table className="admin-table">
        <thead><tr><th>Content area</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Pages</td><td>Editable sections and SEO</td><td><Link href="/admin/pages">Manage</Link></td></tr>
          <tr><td>Service elements</td><td>{elementCount} records</td><td><Link href="/admin/elements">Manage</Link></td></tr>
          <tr><td>Project portfolio</td><td>{publishedProjects} published</td><td><Link href="/admin/projects">Manage</Link></td></tr>
          <tr><td>Products</td><td>{publishedProducts} visible</td><td><Link href="/admin/products">Manage</Link></td></tr>
          <tr><td>Dev Jobs</td><td>{openJobs} open</td><td><Link href="/admin/jobs">Manage</Link></td></tr>
          <tr><td>Enquiries</td><td>{newEnquiryCount} need review</td><td><Link href="/admin/enquiries">Review</Link></td></tr>
        </tbody>
      </table>
    </>
  );
}
