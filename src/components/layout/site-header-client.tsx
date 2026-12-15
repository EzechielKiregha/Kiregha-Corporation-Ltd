"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";

type NavItem = { label: string; href: string; isCta: boolean };

export function SiteHeaderClient({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const links = items.filter((item) => !item.isCta);
  const cta = items.find((item) => item.isCta);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        {cta ? <Link href={cta.href} className="header-cta">{cta.label} <ArrowUpRight size={16} /></Link> : null}
        <button className="menu-button" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {items.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
      ) : null}
    </header>
  );
}
