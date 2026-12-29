"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown, ChevronsDown } from "lucide-react";
import { Logo } from "./logo";

type NavItem = { label: string; href: string; isCta: boolean; openInNewTab?: boolean; parentId?: string | null; children?: NavItem[] };
type ElementItem = { symbol: string; elementName: string; atomicNumber: number; slug: string };
type ProjectItem = { name: string; slug: string; industry: string | null };
const fallbackElements = [
  { atomicNumber: 14, symbol: "Si", elementName: "Silicon", slug: "silicon" },
  { atomicNumber: 26, symbol: "Fe", elementName: "Iron", slug: "iron" },
  { atomicNumber: 29, symbol: "Cu", elementName: "Copper", slug: "copper" },
  { atomicNumber: 79, symbol: "Au", elementName: "Gold", slug: "gold" },
  { atomicNumber: 27, symbol: "Co", elementName: "Cobalt", slug: "cobalt" },
  { atomicNumber: 47, symbol: "Ag", elementName: "Silver", slug: "silver" },
  { atomicNumber: 22, symbol: "Ti", elementName: "Titanium", slug: "titanium" },
  { atomicNumber: 3, symbol: "Li", elementName: "Lithium", slug: "lithium" },
];

export function SiteHeaderClient({ items, elements, projects }: { items: NavItem[]; elements: ElementItem[]; projects: ProjectItem[] }) {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileActiveMenu, setMobileActiveMenu] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(items.filter((item) => !item.isCta).length);
  const [overflowOpen, setOverflowOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const navMeasureRef = useRef<HTMLDivElement>(null);
  const overflowMeasureRef = useRef<HTMLButtonElement>(null);
  const links = items.filter((item) => !item.isCta);
  const cta = items.find((item) => item.isCta);
  const closeMobileNav = () => {
    setOpen(false);
    setMobileActiveMenu(null);
  };

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setActiveMenu(null);
        setOverflowOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setOverflowOpen(false);
        setMobileActiveMenu(null);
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

  useEffect(() => {
    const nav = desktopNavRef.current;
    const measure = navMeasureRef.current;
    if (!nav || !measure) return;

    const updateVisibleCount = () => {
      const availableWidth = nav.clientWidth;
      const itemWidths = Array.from(measure.querySelectorAll<HTMLElement>(".nav-item"), (item) => item.getBoundingClientRect().width);
      const gap = Number.parseFloat(window.getComputedStyle(nav).columnGap) || 0;
      const overflowWidth = overflowMeasureRef.current?.getBoundingClientRect().width ?? 0;
      const totalWidth = itemWidths.reduce((total, width) => total + width, 0) + gap * Math.max(0, itemWidths.length - 1);

      if (totalWidth <= availableWidth) {
        setVisibleCount(itemWidths.length);
        setOverflowOpen(false);
        return;
      }

      let fitCount = 0;
      for (let count = itemWidths.length - 1; count >= 0; count -= 1) {
        const displayedItems = count + 1;
        const requiredWidth = itemWidths.slice(0, count).reduce((total, width) => total + width, 0)
          + overflowWidth
          + gap * Math.max(0, displayedItems - 1);
        if (requiredWidth <= availableWidth) {
          fitCount = count;
          break;
        }
      }
      setVisibleCount(fitCount);
    };

    updateVisibleCount();
    const observer = new ResizeObserver(updateVisibleCount);
    observer.observe(nav);
    observer.observe(measure);
    window.addEventListener("resize", updateVisibleCount);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, [items]);

  const elementItems = elements.length
    ? elements
    : fallbackElements;
  const hasMenu = (item: NavItem) => Boolean(item.children?.length) || ["/elements", "/work"].includes(item.href);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation" ref={desktopNavRef}>
          {links.slice(0, visibleCount).map((item) => {
            const expandable = hasMenu(item);
            return (
              <div
                className="nav-item"
                key={item.href}
                onPointerEnter={(event) => {
                  if (expandable && event.pointerType === "mouse") setActiveMenu(item.href);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setActiveMenu(null);
                }}
              >
                <Link
                  href={item.href}
                  onFocus={() => expandable && setActiveMenu(item.href)}
                  onClick={() => {
                    setActiveMenu(null);
                    setOverflowOpen(false);
                  }}
                >
                  {item.label}
                </Link>
                {expandable ? (
                  <button
                    className="nav-menu-toggle"
                    type="button"
                    aria-label={`${activeMenu === item.href ? "Close" : "Open"} ${item.label} menu`}
                    aria-expanded={activeMenu === item.href}
                    aria-controls={`nav-menu-${item.href.slice(1)}`}
                    onClick={() => setActiveMenu((current) => current === item.href ? null : item.href)}
                  >
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>
                ) : null}
                {expandable && activeMenu === item.href ? (
                  <div className="nav-mega" id={`nav-menu-${item.href.slice(1)}`}>
                    {item.children?.length ? (
                      <>
                        {item.children.map((child) => (
                          <Link href={child.href} target={child.openInNewTab ? "_blank" : undefined} rel={child.openInNewTab ? "noreferrer" : undefined} key={child.href}>
                            <b>{child.label}</b><span>{child.href}</span>
                          </Link>
                        ))}
                      </>
                    ) : item.href === "/elements" ? (
                      <>
                        <div className="nav-mega-grid">
                          {elementItems.slice(0, 8).map((element) => (
                            <Link href={`/elements/${element.slug}`} key={element.slug}>
                              <b>{element.symbol}</b><span>{element.elementName}</span>
                            </Link>
                          ))}
                        </div>
                        <Link className="nav-mega-footer" href="/elements">Explore all elements <ArrowUpRight size={14} /></Link>
                      </>
                    ) : item.href === "/work" ? (
                      <>
                        {projects.map((project) => (
                          <Link href={`/work/${project.slug}`} key={project.slug}>
                            <b>{project.industry ?? "Case study"}</b><span>{project.name}</span>
                          </Link>
                        ))}
                        <Link className="nav-mega-footer" href="/work">View complete work <ArrowUpRight size={14} /></Link>
                      </>
                    ) : (
                      <>
                        <Link href={item.href}><b>{item.label}</b><span>View the complete {item.label.toLowerCase()} overview</span></Link>
                        {item.href === "/process" ? <Link href="/contact"><b>Start a project</b><span>Discuss your next build</span></Link> : null}
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
          {visibleCount < links.length ? (
            <div className="nav-overflow">
              <button
                className="nav-overflow-button"
                type="button"
                aria-expanded={overflowOpen}
                aria-controls="nav-overflow-menu"
                onClick={() => {
                  setActiveMenu(null);
                  setOverflowOpen((current) => !current);
                }}
              >
                More <ChevronsDown size={15} aria-hidden="true" />
              </button>
              {overflowOpen ? (
                <div className="nav-overflow-menu" id="nav-overflow-menu">
                  {links.slice(visibleCount).map((item) => (
                    <div className="nav-overflow-item" key={item.href}>
                      <Link href={item.href} onClick={() => setOverflowOpen(false)}>{item.label}</Link>
                      {item.children?.length ? (
                        <div className="nav-overflow-children">
                          {item.children.map((child) => (
                            <Link href={child.href} target={child.openInNewTab ? "_blank" : undefined} rel={child.openInNewTab ? "noreferrer" : undefined} onClick={() => setOverflowOpen(false)} key={child.href}>
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="nav-measure" ref={navMeasureRef} aria-hidden="true">
            {links.map((item) => (
              <div className="nav-item" key={item.href}>
                <Link href={item.href}>{item.label}</Link>
                {hasMenu(item) ? <span className="nav-menu-toggle"><ChevronDown size={14} /></span> : null}
              </div>
            ))}
            <button className="nav-overflow-button" type="button" ref={overflowMeasureRef}>More <ChevronsDown size={15} /></button>
          </div>
        </nav>
        {cta ? <Link href={cta.href} className="header-cta">{cta.label} <ArrowUpRight size={16} /></Link> : null}
        <button className="menu-button" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {items.map((item) => {
            const expandable = hasMenu(item);
            const expanded = mobileActiveMenu === item.href;
            return (
              <div className="mobile-nav-item" key={item.href}>
                <div className="mobile-nav-row">
                  <Link href={item.href} onClick={closeMobileNav}>{item.label}</Link>
                  {expandable ? (
                    <button
                      className="mobile-nav-toggle"
                      type="button"
                      aria-label={`${expanded ? "Close" : "Open"} ${item.label} submenu`}
                      aria-expanded={expanded}
                      aria-controls={`mobile-nav-menu-${item.href.slice(1)}`}
                      onClick={() => setMobileActiveMenu((current) => current === item.href ? null : item.href)}
                    >
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                {expandable && expanded ? (
                  <div className="mobile-nav-submenu" id={`mobile-nav-menu-${item.href.slice(1)}`}>
                    {item.children?.length ? (
                      <>
                        {item.children.map((child) => (
                          <Link href={child.href} target={child.openInNewTab ? "_blank" : undefined} rel={child.openInNewTab ? "noreferrer" : undefined} onClick={closeMobileNav} key={child.href}>{child.label}</Link>
                        ))}
                      </>
                    ) : item.href === "/elements" ? (
                      <>
                        {elementItems.slice(0, 8).map((element) => (
                          <Link href={`/elements/${element.slug}`} key={element.slug} onClick={closeMobileNav}>
                            <b>{element.symbol}</b>{element.elementName}
                          </Link>
                        ))}
                        <Link href="/elements" onClick={closeMobileNav}>Explore all elements</Link>
                      </>
                    ) : item.href === "/work" ? (
                      <>
                        {projects.map((project) => (
                          <Link href={`/work/${project.slug}`} key={project.slug} onClick={closeMobileNav}>
                            <b>{project.industry ?? "Case study"}</b>{project.name}
                          </Link>
                        ))}
                        <Link href="/work" onClick={closeMobileNav}>View complete work</Link>
                      </>
                    ) : (
                      <>
                        <Link href={item.href} onClick={closeMobileNav}>View {item.label.toLowerCase()}</Link>
                        {item.href === "/process" ? <Link href="/contact" onClick={closeMobileNav}>Start a project</Link> : null}
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
