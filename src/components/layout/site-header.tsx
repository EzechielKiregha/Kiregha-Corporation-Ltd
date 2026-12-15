import { connection } from "next/server";
import { db } from "@/lib/db";
import { SiteHeaderClient } from "./site-header-client";

export async function SiteHeader() {
  await connection();
  const items = await db.navigationItem.findMany({
    where: { enabled: true },
    orderBy: { position: "asc" },
    select: { label: true, href: true, isCta: true },
  });
  return <SiteHeaderClient items={items} />;
}
