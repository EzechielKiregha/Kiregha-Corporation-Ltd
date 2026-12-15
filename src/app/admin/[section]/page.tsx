import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { elements, projects } from "@/lib/cms";

const labels: Record<string, { title: string; description: string }> = {
  pages: { title: "Pages", description: "Public pages and structured sections." },
  elements: { title: "Elements", description: "Periodic service architecture." },
  projects: { title: "Projects", description: "Case-study portfolio and publication state." },
  enquiries: { title: "Enquiries", description: "Project enquiries stored in PostgreSQL." },
  navigation: { title: "Navigation", description: "Public navigation links and call-to-action items." },
  media: { title: "Media", description: "Cloud-hosted media and alternative text." },
  settings: { title: "Global settings", description: "Brand, contact, footer and SEO defaults." },
  users: { title: "Administrators", description: "Owner and editor access controlled by server authorization." },
};

export const instant = false;

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  await connection();
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  const { section } = await params;
  const label = labels[section];
  if (!label) redirect("/admin");

  const rows =
    section === "elements" ? elements.map((item) => [item.title, "Published seed", "Element"]) :
    section === "projects" ? projects.map((item) => [item.name, "Draft", "Project"]) :
    section === "pages" ? [["Homepage", "Managed", "Page"], ["Elements", "Managed", "Page"], ["Process", "Managed", "Page"], ["Work", "Draft portfolio", "Page"]] :
    section === "enquiries" ? [["No local database sample", "New", "Enquiry"]] :
    [[label.title, "Configure with environment", "Setting"]];

  return (
    <>
      <div className="admin-top">
        <div><p style={{ color: "#667085", margin: 0 }}>Content management</p><h1 style={{ margin: "6px 0" }}>{label.title}</h1></div>
      </div>
      <p style={{ color: "#667085" }}>{label.description}</p>
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Status</th><th>Type</th></tr></thead>
        <tbody>{rows.map((row, index) => <tr key={index}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
      </table>
    </>
  );
}
