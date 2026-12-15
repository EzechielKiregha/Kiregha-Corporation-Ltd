import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/db";
import { Logo } from "./logo";

export async function SiteFooter() {
  await connection();
  const settings = await db.siteSettings.findFirst();
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo inverse />
          <p>{settings?.footerDescription ?? "Digital products, intelligent systems and scalable technology infrastructure."}</p>
        </div>
        <div>
          <span className="footer-label">Explore</span>
          <Link href="/elements">Elements</Link>
          <Link href="/process">Process</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">Story</Link>
        </div>
        <div>
          <span className="footer-label">Information</span>
          {settings?.contactEmail ? <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a> : <Link href="/contact">Project enquiry</Link>}
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div className="footer-cta">
          <span className="footer-label">Have a challenge?</span>
          <Link href="/contact">Let&apos;s engineer it <span>↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{settings?.copyrightText ?? "© Kiregha Corp"}</span>
        <span>{settings?.businessLocation ?? "Democratic Republic of Congo · East Africa"}</span>
      </div>
    </footer>
  );
}
