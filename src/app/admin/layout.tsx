import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div style={{ fontWeight: 800, marginBottom: 24 }}>KIREGHA ADMIN</div>
        <nav>
          <Link href="/admin">Overview</Link>
          <Link href="/admin/pages">Pages</Link>
          <Link href="/admin/elements">Elements</Link>
          <Link href="/admin/projects">Projects</Link>
          <Link href="/admin/process">Process</Link>
          <Link href="/admin/team">Team</Link>
          <Link href="/admin/testimonials">Testimonials</Link>
          <Link href="/admin/faqs">FAQs</Link>
          <Link href="/admin/enquiries">Enquiries</Link>
          <Link href="/admin/navigation">Navigation</Link>
          <Link href="/admin/media">Media</Link>
          <Link href="/admin/settings">Settings</Link>
          <Link href="/admin/users">Administrators</Link>
        </nav>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
