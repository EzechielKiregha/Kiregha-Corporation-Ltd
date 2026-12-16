"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";

type NavItem = { label: string; href: string; isCta: boolean };
type ElementItem = { symbol: string; elementName: string; atomicNumber: number; slug: string };
type ProjectItem = { name: string; slug: string; industry: string | null };
const fallbackElements = [
  ["Si", "Silicon"], ["Fe", "Iron"], ["Cu", "Copper"], ["Au", "Gold"],
  ["Co", "Cobalt"], ["Ag", "Silver"], ["Ti", "Titanium"], ["Li", "Lithium"],
];

export function SiteHeaderClient({ items, elements, projects }: { items: NavItem[]; elements: ElementItem[]; projects: ProjectItem[] }) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const links = items.filter((item) => !item.isCta);
  const cta = items.find((item) => item.isCta);

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setActiveMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setOpen(false);
      }
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  const elementItems = elements.length
    ? elements
    : fallbackElements.map(([symbol, elementName], index) => ({ symbol, elementName, atomicNumber: index + 1, slug: elementName.toLowerCase() }));

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((item) => {
            const hasMenu = ["/elements", "/work", "/process", "/about"].includes(item.href);
            return (
              <div
                className="nav-item"
                key={item.href}
                onMouseEnter={() => hasMenu && setActiveMenu(item.href)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  href={item.href}
                  aria-haspopup={hasMenu ? "true" : undefined}
                  aria-expanded={hasMenu ? activeMenu === item.href : undefined}
                  onFocus={() => hasMenu && setActiveMenu(item.href)}
                  onClick={() => setActiveMenu(null)}
                >
                  {item.label}
                </Link>
                {hasMenu && activeMenu === item.href ? (
                  <div className="nav-mega" role="menu">
                    {item.href === "/elements" ? (
                      <>
                        <div className="nav-mega-grid">
                          {elementItems.slice(0, 8).map((element) => (
                            <Link role="menuitem" href={`/elements/${element.slug}`} key={element.slug}>
                              <b>{element.symbol}</b><span>{element.elementName}</span>
                            </Link>
                          ))}
                        </div>
                        <Link className="nav-mega-footer" href="/elements">Explore all elements <ArrowUpRight size={14} /></Link>
                      </>
                    ) : item.href === "/work" ? (
                      <>
                        {projects.map((project) => (
                          <Link role="menuitem" href={`/work/${project.slug}`} key={project.slug}>
                            <b>{project.industry ?? "Case study"}</b><span>{project.name}</span>
                          </Link>
                        ))}
                        <Link className="nav-mega-footer" href="/work">View complete work <ArrowUpRight size={14} /></Link>
                      </>
                    ) : (
                      <>
                        <Link role="menuitem" href={item.href}><b>{item.label}</b><span>View the complete {item.label.toLowerCase()} overview</span></Link>
                        {item.href === "/process" ? <Link role="menuitem" href="/contact"><b>Start a project</b><span>Discuss your next build</span></Link> : null}
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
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
