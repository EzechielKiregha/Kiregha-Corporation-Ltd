"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const groups = [
  { title: "CONTENT", items: [["Overview", "/admin"], ["Pages", "/admin/pages"], ["Elements", "/admin/elements"], ["Projects", "/admin/projects"], ["Products", "/admin/products"], ["Dev Jobs", "/admin/jobs"], ["Process", "/admin/process"]] },
  { title: "COMPANY", items: [["Team", "/admin/team"], ["Gallery", "/admin/gallery"], ["Testimonials", "/admin/testimonials"], ["FAQs", "/admin/faqs"]] },
  { title: "MARKETPLACE", items: [["Service offers", "/admin/marketplace"], ["Payment plans", "/admin/payments"], ["Service enquiries", "/admin/service-enquiries"]] },
  { title: "OPERATIONS", items: [["Enquiries", "/admin/enquiries"]] },
  { title: "CONFIGURATION", items: [["Navigation", "/admin/navigation"], ["Media", "/admin/media"], ["Settings", "/admin/settings"], ["Administrators", "/admin/users"]] },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/admin" aria-label="Kiregha Corp dashboard">KIREGHA <b>CORP</b><small>CONTENT STUDIO</small></Link>
        <nav aria-label="Admin navigation">
          {groups.map((group) => (
            <div className="admin-nav-group" key={group.title}>
              <span>{group.title}</span>
              {group.items.map(([label, href]) => (
                <Link
                  className={pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)) ? "active" : ""}
                  href={href}
                  key={href}
                  aria-current={pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)) ? "page" : undefined}
                >{label}</Link>
              ))}
            </div>
          ))}
        </nav>
        <Link className="admin-view-site" href="/">View public site ↗</Link>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
