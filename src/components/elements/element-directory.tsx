"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { ElementRecord } from "@/lib/cms";

export function ElementDirectory({ elements }: { elements: ElementRecord[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(elements.map((element) => element.category))], [elements]);
  const filtered = elements.filter((element) => {
    const searchText = `${element.elementName} ${element.symbol} ${element.title} ${element.category} ${element.capabilities.join(" ")}`.toLowerCase();
    return (category === "All" || element.category === category) && searchText.includes(query.toLowerCase().trim());
  });

  return (
    <>
      <label className="element-search">
        <Search size={17} aria-hidden="true" />
        <span className="sr-only">Search services by name or capability</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search elements or capabilities" />
      </label>
      <div className="filter-bar" aria-label="Filter by category">
        {categories.map((item) => (
          <button type="button" className={`filter-chip${category === item ? " active" : ""}`} onClick={() => setCategory(item)} key={item}>
            {item}
          </button>
        ))}
      </div>
      {filtered.length ? (
        <div className="elements-grid">
          {filtered.map((element) => (
            <Link href={`/elements/${element.slug}`} className="element-card" style={{ "--accent": element.accent ?? "#1682DB" } as React.CSSProperties} key={element.slug}>
              <div className="element-top"><span>{element.atomicNumber}</span><span>{element.category}</span></div>
              <div className="element-symbol">{element.symbol}</div>
              <div className="element-name">{element.elementName}</div>
              <h3>{element.title}</h3>
              <p>{element.shortDescription}</p>
              <span className="element-link">View element <ArrowUpRight size={13} /></span>
            </Link>
          ))}
        </div>
      ) : <p className="admin-empty">No elements match your search.</p>}
    </>
  );
}
