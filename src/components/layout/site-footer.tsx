import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo inverse />
          <p>Digital products, intelligent systems and scalable technology infrastructure for ambitious organizations.</p>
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
          <Link href="/contact">Project enquiry</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div className="footer-cta">
          <span className="footer-label">Have a challenge?</span>
          <Link href="/contact">Let&apos;s engineer it <span>↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Kiregha Corp</span>
        <span>Democratic Republic of Congo · East Africa</span>
      </div>
    </footer>
  );
}
