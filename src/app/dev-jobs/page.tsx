import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/lib/db";
import { getCmsMetadata, PageHero } from "@/components/public/cms-page";
import { PublicCardCover } from "@/components/public/public-card-cover";

export const instant = false;
export async function generateMetadata() { return getCmsMetadata("dev-jobs"); }

export default async function DevJobsPage() {
  await connection();
  const now = new Date();
  const jobs = await db.job.findMany({
    where: { status: "OPEN", OR: [{ applicationDeadline: null }, { applicationDeadline: { gte: now } }] },
    orderBy: [{ featured: "desc" }, { position: "asc" }, { createdAt: "desc" }],
  });
  return (
    <main>
      <PageHero slug="dev-jobs" kicker="Dev Jobs" />
      <section className="section">
        {jobs.length ? <div className="elements-grid public-card-grid">{jobs.map((job) => <Link className="element-card" href={`/dev-jobs/${job.slug}`} key={job.id}>
          <PublicCardCover src={job.coverImageUrl} alt={`${job.title} cover`} />
          <div className="element-top"><span>{job.department ?? "Team"}</span><span>{job.featured ? "Featured" : "Opportunity"}</span></div>
          <h2>{job.title}</h2>
          <p>{job.summary ?? job.description}</p>
          <div className="project-tags"><span>{job.location ?? "Location flexible"}</span>{job.employmentType ? <span>{job.employmentType}</span> : null}{job.workplaceType ? <span>{job.workplaceType}</span> : null}{job.experienceLevel ? <span>{job.experienceLevel}</span> : null}</div>
          {job.applicationDeadline ? <p>Application deadline: {job.applicationDeadline.toLocaleDateString()}</p> : null}
          <span className="element-link">View position <ArrowUpRight size={13} /></span>
        </Link>)}</div> : <p className="public-content-empty">No open positions at the moment. Please check back later for future opportunities.</p>}
      </section>
    </main>
  );
}
