"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const groups = [
  { title: "CONTENT", items: [["Overview", "/admin"], ["Pages", "/admin/pages"], ["Elements", "/admin/elements"], ["Projects", "/admin/projects"], ["Products", "/admin/products"], ["Dev Jobs", "/admin/jobs"], ["Process", "/admin/process"]] },
  { title: "COMPANY", items: [["Team", "/admin/team"], ["Testimonials", "/admin/testimonials"], ["FAQs", "/admin/faqs"]] },
  { title: "OPERATIONS", items: [["Enquiries", "/admin/enquiries"]] },
  { title: "CONFIGURATION", items: [["Navigation", "/admin/navigation"], ["Media", "/admin/media"], ["Settings", "/admin/settings"], ["Administrators", "/admin/users"]] },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">KIREGHA <b>CORP</b></div>
        <nav aria-label="Admin navigation">
          {groups.map((group) => (
            <div className="admin-nav-group" key={group.title}>
              <span>{group.title}</span>
              {group.items.map(([label, href]) => (
                <Link className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
