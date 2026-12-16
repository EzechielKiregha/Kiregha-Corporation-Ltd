import { connection } from "next/server";
import { db } from "@/lib/db";
import { SiteHeaderClient } from "./site-header-client";

export async function SiteHeader() {
  await connection();
  const [items, elements, projects] = await Promise.all([
    db.navigationItem.findMany({
      where: { enabled: true, parentId: null },
      orderBy: { position: "asc" },
      select: { label: true, href: true, isCta: true, openInNewTab: true, parentId: true, children: { where: { enabled: true }, orderBy: { position: "asc" }, select: { label: true, href: true, isCta: true, openInNewTab: true, parentId: true } } },
    }),
    db.elementService.findMany({
      where: { status: "PUBLISHED", visible: true },
      orderBy: { position: "asc" },
      take: 8,
      select: { symbol: true, elementName: true, atomicNumber: true, slug: true },
    }).catch(() => []),
    db.project.findMany({
      where: { status: "PUBLISHED", noIndex: false },
      orderBy: [{ featured: "desc" }, { position: "asc" }],
      take: 3,
      select: { name: true, slug: true, industry: true },
    }).catch(() => []),
  ]);
  return <SiteHeaderClient items={items} elements={elements} projects={projects} />;
}
