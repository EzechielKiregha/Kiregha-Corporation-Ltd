import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function AdminPage() {
  await connection();
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <>
      <div className="admin-top">
        <div>
          <p style={{ color: "#667085", margin: 0 }}>Kiregha Corp CMS</p>
          <h1 style={{ margin: "6px 0" }}>Good to see you, {session.user.name ?? "Administrator"}.</h1>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat-card"><span>Published projects</span><strong>0</strong></div>
        <div className="stat-card"><span>Service elements</span><strong>8</strong></div>
        <div className="stat-card"><span>New enquiries</span><strong>—</strong></div>
        <div className="stat-card"><span>Draft pages</span><strong>—</strong></div>
      </div>
      <table className="admin-table">
        <thead><tr><th>Content area</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>Homepage</td><td>Managed in CMS seed model</td><td>Configure</td></tr>
          <tr><td>Service elements</td><td>8 initial elements</td><td>Configure</td></tr>
          <tr><td>Project portfolio</td><td>Draft-only entries</td><td>Configure</td></tr>
          <tr><td>Enquiries</td><td>Database-backed</td><td>Review</td></tr>
        </tbody>
      </table>
    </>
  );
}
