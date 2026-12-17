import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { CmsContentPage } from "@/components/public/cms-page";

export const instant = false;
export const metadata = { robots: { index: false, follow: false, nocache: true } };

export default async function AdminPagePreview({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  await requireAdmin();
  const { slug } = await params;
  const page = await db.page.findUnique({ where: { slug }, select: { id: true, title: true, status: true } });
  if (!page) notFound();

  return (
    <>
      <div className="preview-toolbar">
        <div><b>Preview mode</b><span>{page.title} · {page.status.toLowerCase()}</span></div>
        <Link href="/admin/pages">Back to page editor</Link>
      </div>
      <CmsContentPage slug={slug} preview />
    </>
  );
}
