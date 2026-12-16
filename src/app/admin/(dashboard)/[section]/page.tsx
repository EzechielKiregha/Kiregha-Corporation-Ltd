import { redirect } from "next/navigation";
import Link from "next/link";
import { connection } from "next/server";
import type { Prisma } from "@prisma/client";
import { AdminActionForm } from "@/components/admin/action-form";
import {
  deleteRecordAction,
  saveElementAction,
  saveFaqAction,
  saveNavigationAction,
  savePageAction,
  savePageSectionAction,
  saveProcessStepAction,
  saveProjectAction,
  saveSettingsAction,
  saveTeamMemberAction,
  saveTestimonialAction,
  updateAdministratorRoleAction,
  updateEnquiryAction,
  updateMediaAltAction,
} from "@/app/admin/actions";
import { MediaUploader } from "@/components/admin/media-uploader";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

const labels: Record<string, { title: string; description: string }> = {
  pages: { title: "Pages", description: "Edit page metadata, publication and structured sections." },
  elements: { title: "Elements", description: "Create and maintain periodic service elements." },
  projects: { title: "Projects", description: "Manage case studies and their publication state." },
  enquiries: { title: "Enquiries", description: "Review and update private project submissions." },
  navigation: { title: "Navigation", description: "Manage public navigation items and calls to action." },
  media: { title: "Media", description: "Upload and manage approved website media." },
  settings: { title: "Global settings", description: "Manage brand, contact, footer and SEO defaults." },
  users: { title: "Administrators", description: "Manage allowed administrator roles." },
  process: { title: "Process", description: "Edit the engineering delivery stages." },
  team: { title: "Team", description: "Manage team profiles. Unpublished profiles remain private." },
  testimonials: { title: "Testimonials", description: "Manage approved testimonials; none are published by default." },
  faqs: { title: "FAQs", description: "Manage public frequently asked questions." },
};

function Field({ label, name, defaultValue = "", type = "text", required = false }: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      <input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} />
    </label>
  );
}

function Area({ label, name, defaultValue = "", required = false }: {
  label: string;
  name: string;
  defaultValue?: string | null;
  required?: boolean;
}) {
  return (
    <label className="admin-field admin-field-full">
      <span>{label}</span>
      <textarea name={name} defaultValue={defaultValue ?? ""} required={required} />
    </label>
  );
}

function Check({ label, name, defaultChecked = false }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="admin-check">
      <input name={name} type="checkbox" defaultChecked={defaultChecked} />
      <span>{label}</span>
    </label>
  );
}

function StatusField({ defaultValue = "DRAFT" }: { defaultValue?: string }) {
  return (
    <label className="admin-field">
      <span>Publication status</span>
      <select name="status" defaultValue={defaultValue}>
        <option value="DRAFT">Draft</option>
        <option value="PUBLISHED">Published</option>
        <option value="ARCHIVED">Archived</option>
      </select>
    </label>
  );
}

function DeleteForm({ entity, id, label = "Delete" }: { entity: string; id: string; label?: string }) {
  return (
    <AdminActionForm action={deleteRecordAction} submitLabel={label} className="admin-delete-form" confirmBeforeSubmit>
      <input type="hidden" name="entity" value={entity} />
      <input type="hidden" name="id" value={id} />
    </AdminActionForm>
  );
}

function contentString(content: Prisma.JsonValue, key: string) {
  if (content !== null && typeof content === "object" && !Array.isArray(content)) {
    const value = content[key];
    return typeof value === "string" ? value : "";
  }
  return "";
}

function socialString(content: Prisma.JsonValue, key: string) {
  if (content !== null && typeof content === "object" && !Array.isArray(content)) {
    const value = content[key];
    return typeof value === "string" ? value : "";
  }
  return "";
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="admin-top">
      <div>
        <p className="admin-eyebrow">Kiregha Corp CMS</p>
        <h1>{title}</h1>
        <p className="admin-description">{description}</p>
      </div>
    </div>
  );
}

export const instant = false;

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  await connection();
  await requireAdmin();
  const { section } = await params;
  const label = labels[section];
  if (!label) redirect("/admin");

  if (section === "elements") {
    const records = await db.elementService.findMany({ orderBy: [{ position: "asc" }, { atomicNumber: "asc" }] });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Create element</h2>
        <ElementForm />
        <h2 className="admin-section-title">Existing elements · {records.length}</h2>
        {records.map((item) => (
          <details className="admin-record" key={item.id}>
            <summary><b>{item.symbol}</b> {item.title}<span>{item.status}</span></summary>
            <ElementForm item={item} />
            <DeleteForm entity="element" id={item.id} />
          </details>
        ))}
      </>
    );
  }

  if (section === "projects") {
    const records = await db.project.findMany({ include: { tags: true }, orderBy: [{ position: "asc" }, { updatedAt: "desc" }] });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Create project</h2>
        <ProjectForm />
        <h2 className="admin-section-title">Projects · {records.length}</h2>
        {records.map((item) => (
          <details className="admin-record" key={item.id}>
            <summary>{item.name}<span>{item.status}</span></summary>
            <ProjectForm item={item} />
            <DeleteForm entity="project" id={item.id} />
          </details>
        ))}
      </>
    );
  }

  if (section === "pages") {
    const records = await db.page.findMany({ include: { sections: { orderBy: { position: "asc" } } }, orderBy: { updatedAt: "desc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Create page</h2>
        <PageForm />
        <h2 className="admin-section-title">Pages · {records.length}</h2>
        {records.map((item) => (
          <details className="admin-record" key={item.id}>
            <summary>{item.title}<span>{item.status} · /{item.slug}</span></summary>
            <p className="admin-preview-link"><a href={`/admin/preview/${item.slug}`}>Preview page ↗</a></p>
            <PageForm item={item} />
            <DeleteForm entity="page" id={item.id} />
            <div className="admin-subsection">
              <h3>Sections · {item.sections.length}</h3>
              <PageSectionForm pageId={item.id} />
              {item.sections.map((entry) => (
                <details className="admin-record admin-record-nested" key={entry.id}>
                  <summary>{entry.title || entry.type}<span>{entry.enabled ? "Enabled" : "Disabled"} · #{entry.position}</span></summary>
                  <PageSectionForm pageId={item.id} section={entry} />
                  <DeleteForm entity="section" id={entry.id} />
                </details>
              ))}
            </div>
          </details>
        ))}
      </>
    );
  }

  if (section === "navigation") {
    const records = await db.navigationItem.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Add navigation item</h2>
        <NavigationForm />
        <h2 className="admin-section-title">Navigation items · {records.length}</h2>
        {records.map((item) => (
          <details className="admin-record" key={item.id}>
            <summary>{item.label}<span>{item.enabled ? "Enabled" : "Disabled"} · #{item.position}</span></summary>
            <NavigationForm item={item} />
            <DeleteForm entity="navigation" id={item.id} />
          </details>
        ))}
      </>
    );
  }

  if (section === "settings") {
    const item = await db.siteSettings.findFirst();
    return (
      <>
        <SectionHeading {...label} />
        <SettingsForm item={item} />
      </>
    );
  }

  if (section === "enquiries") {
    const records = await db.contactSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    return (
      <>
        <SectionHeading {...label} />
        <p><Link className="admin-link-button" href="/api/admin/enquiries/export">Export enquiries CSV</Link></p>
        {records.length === 0 ? <p className="admin-empty">No enquiries received yet.</p> : records.map((item) => (
          <details className="admin-record" key={item.id}>
            <summary>{item.fullName} · {item.projectType}<span>{item.status} · {item.createdAt.toLocaleDateString()}</span></summary>
            <div className="admin-record-content">
              <p><b>Email:</b> {item.email}</p>
              {item.companyName ? <p><b>Company:</b> {item.companyName}</p> : null}
              <p><b>Preferred contact:</b> {item.preferredMethod}</p>
              <p className="admin-long-text">{item.description}</p>
              <AdminActionForm action={updateEnquiryAction}>
                <input type="hidden" name="id" value={item.id} />
                <label className="admin-field"><span>Status</span><select name="status" defaultValue={item.status}>
                  <option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="IN_PROGRESS">In progress</option><option value="CLOSED">Closed</option>
                </select></label>
                <Area label="Internal notes" name="internalNotes" defaultValue={item.internalNotes} />
              </AdminActionForm>
            </div>
          </details>
        ))}
      </>
    );
  }

  if (section === "process") {
    const records = await db.processStep.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Add process stage</h2><ProcessForm />
        {records.map((item) => <details className="admin-record" key={item.id}><summary>{item.number} · {item.title}<span>{item.enabled ? "Enabled" : "Disabled"}</span></summary><ProcessForm item={item} /><DeleteForm entity="process" id={item.id} /></details>)}
      </>
    );
  }

  if (section === "team") {
    const records = await db.teamMember.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Add team member</h2><TeamForm />
        {records.map((item) => <details className="admin-record" key={item.id}><summary>{item.name} · {item.role}<span>{item.published ? "Published" : "Draft"}</span></summary><TeamForm item={item} /><DeleteForm entity="team" id={item.id} /></details>)}
      </>
    );
  }

  if (section === "testimonials") {
    const records = await db.testimonial.findMany({ orderBy: { attribution: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Add testimonial</h2><TestimonialForm />
        {records.map((item) => <details className="admin-record" key={item.id}><summary>{item.attribution}<span>{item.published ? "Published" : "Draft"}</span></summary><TestimonialForm item={item} /><DeleteForm entity="testimonial" id={item.id} /></details>)}
      </>
    );
  }

  if (section === "faqs") {
    const records = await db.fAQ.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <h2 className="admin-section-title">Add FAQ</h2><FaqForm />
        {records.map((item) => <details className="admin-record" key={item.id}><summary>{item.question}<span>{item.published ? "Published" : "Draft"}</span></summary><FaqForm item={item} /><DeleteForm entity="faq" id={item.id} /></details>)}
      </>
    );
  }

  if (section === "users") {
    const currentUser = await requireAdmin();
    if (currentUser.role !== "OWNER") redirect("/admin");
    const records = await db.user.findMany({ orderBy: { createdAt: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <p className="admin-description">Only accounts in ADMIN_EMAILS can authenticate. The first allowlisted account to sign in becomes the owner.</p>
        {records.map((item) => (
          <div className="admin-record-content admin-user-row" key={item.id}>
            <span>{item.name ?? item.email}<small>{item.email}</small></span>
            <AdminActionForm action={updateAdministratorRoleAction}>
              <input type="hidden" name="id" value={item.id} />
              <label className="admin-field"><span>Role</span><select name="role" defaultValue={item.role}><option value="OWNER">Owner</option><option value="EDITOR">Editor</option></select></label>
            </AdminActionForm>
          </div>
        ))}
      </>
    );
  }

  if (section === "media") {
    const records = await db.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
    return (
      <>
        <SectionHeading {...label} />
        <MediaUploader />
        <div className="admin-media-grid">
          {records.map((item) => <article className="admin-media-card" key={item.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.url} alt={item.altText ?? item.name} />
            <b>{item.name}</b><span>{item.mimeType} · {Math.ceil(item.size / 1024)} KB</span>
            <AdminActionForm action={updateMediaAltAction} className="admin-form-grid">
              <input type="hidden" name="id" value={item.id} />
              <Field label="Alternative text" name="altText" defaultValue={item.altText} required />
            </AdminActionForm>
            <DeleteForm entity="media" id={item.id} label="Delete image" />
          </article>)}
        </div>
      </>
    );
  }

  return redirect("/admin");
}

function ElementForm({ item }: { item?: Awaited<ReturnType<typeof db.elementService.findFirst>> extends infer T ? Exclude<T, null> : never }) {
  return (
    <AdminActionForm action={saveElementAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Atomic number" name="atomicNumber" type="number" defaultValue={item?.atomicNumber ?? ""} required />
      <Field label="Symbol" name="symbol" defaultValue={item?.symbol} required />
      <Field label="Chemical element name" name="elementName" defaultValue={item?.elementName} required />
      <Field label="URL slug" name="slug" defaultValue={item?.slug} required />
      <Field label="Service category" name="category" defaultValue={item?.category} required />
      <Field label="Service title" name="title" defaultValue={item?.title} required />
      <Field label="Accent color" name="accent" defaultValue={item?.accent} />
      <Field label="Display order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Area label="Short description" name="shortDescription" defaultValue={item?.shortDescription} required />
      <Area label="Detailed description" name="detailedDescription" defaultValue={item?.detailedDescription} required />
      <Area label="Capabilities (one per line)" name="capabilities" defaultValue={item?.capabilities.join("\n")} />
      <Area label="Deliverables (one per line)" name="deliverables" defaultValue={item?.deliverables.join("\n")} />
      <Area label="Technologies (one per line)" name="technologies" defaultValue={item?.technologies.join("\n")} />
      <Area label="Project examples (one per line)" name="projectExamples" defaultValue={item?.projectExamples.join("\n")} />
      <StatusField defaultValue={item?.status ?? "DRAFT"} />
      <div className="admin-check-row"><Check label="Visible" name="visible" defaultChecked={item?.visible ?? true} /><Check label="Featured" name="featured" defaultChecked={item?.featured} /></div>
    </AdminActionForm>
  );
}

function ProjectForm({ item }: { item?: Awaited<ReturnType<typeof db.project.findFirst>> & { tags: { name: string }[] } }) {
  return (
    <AdminActionForm action={saveProjectAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Project name" name="name" defaultValue={item?.name} required />
      <Field label="Slug" name="slug" defaultValue={item?.slug} required />
      <Field label="Client (approved only)" name="client" defaultValue={item?.client} />
      <Field label="Industry" name="industry" defaultValue={item?.industry} />
      <Area label="Summary" name="summary" defaultValue={item?.summary} required />
      <Area label="Challenge" name="challenge" defaultValue={item?.challenge} />
      <Area label="Solution" name="solution" defaultValue={item?.solution} />
      <Area label="Implementation" name="implementation" defaultValue={item?.implementation} />
      <Area label="Technologies (one per line)" name="technologies" defaultValue={item?.technologies.join("\n")} />
      <Area label="Image URLs (one per line)" name="images" defaultValue={item?.images.join("\n")} />
      <Area label="Verified outcomes (one per line)" name="outcomes" defaultValue={item?.outcomes.join("\n")} />
      <Area label="Tags (one per line)" name="tags" defaultValue={item?.tags.map((tag) => tag.name).join("\n")} />
      <Field label="Project URL" name="projectUrl" defaultValue={item?.projectUrl} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <Field label="Display order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <StatusField defaultValue={item?.status ?? "DRAFT"} />
      <div className="admin-check-row"><Check label="Featured" name="featured" defaultChecked={item?.featured} /><Check label="No index" name="noIndex" defaultChecked={item?.noIndex} /></div>
    </AdminActionForm>
  );
}

function PageForm({ item }: { item?: Awaited<ReturnType<typeof db.page.findFirst>> }) {
  return (
    <AdminActionForm action={savePageAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Page title" name="title" defaultValue={item?.title} required />
      <Field label="Route slug (use home for /)" name="slug" defaultValue={item?.slug} required />
      <Area label="Description" name="description" defaultValue={item?.description} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <Field label="Canonical URL" name="canonicalUrl" defaultValue={item?.canonicalUrl} />
      <Field label="Open Graph image URL" name="ogImage" defaultValue={item?.ogImage} />
      <StatusField defaultValue={item?.status ?? "DRAFT"} />
      <Check label="No index" name="noIndex" defaultChecked={item?.noIndex} />
    </AdminActionForm>
  );
}

function PageSectionForm({ pageId, section }: {
  pageId: string;
  section?: { id: string; type: string; title: string | null; enabled: boolean; position: number; content: Prisma.JsonValue };
}) {
  return (
    <AdminActionForm action={savePageSectionAction} className="admin-form-grid">
      <input type="hidden" name="pageId" value={pageId} />
      {section ? <input type="hidden" name="id" value={section.id} /> : null}
      <label className="admin-field"><span>Section type</span><select name="type" defaultValue={section?.type ?? "RichText"}>
        {["Hero", "RichText", "Stats", "Marquee", "ElementGrid", "Process", "ProjectGrid", "FeatureGrid", "TeamGrid", "Testimonials", "CTA", "FAQ", "Contact"].map((type) => <option key={type}>{type}</option>)}
      </select></label>
      <Field label="Internal section name" name="title" defaultValue={section?.title} />
      <Field label="Eyebrow" name="eyebrow" defaultValue={section ? contentString(section.content, "eyebrow") : ""} />
      <Field label="Heading" name="heading" defaultValue={section ? contentString(section.content, "heading") : ""} />
      <Area label="Body content" name="body" defaultValue={section ? contentString(section.content, "body") : ""} />
      <Field label="CTA label" name="ctaLabel" defaultValue={section ? contentString(section.content, "ctaLabel") : ""} />
      <Field label="CTA URL" name="ctaHref" defaultValue={section ? contentString(section.content, "ctaHref") : ""} />
      <Field label="Secondary CTA label" name="secondaryCtaLabel" defaultValue={section ? contentString(section.content, "secondaryCtaLabel") : ""} />
      <Field label="Secondary CTA URL" name="secondaryCtaHref" defaultValue={section ? contentString(section.content, "secondaryCtaHref") : ""} />
      <Field label="Order" name="position" type="number" defaultValue={section?.position ?? 0} />
      <Check label="Enabled" name="enabled" defaultChecked={section?.enabled ?? true} />
    </AdminActionForm>
  );
}

function NavigationForm({ item }: { item?: Awaited<ReturnType<typeof db.navigationItem.findFirst>> }) {
  return (
    <AdminActionForm action={saveNavigationAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Label" name="label" defaultValue={item?.label} required />
      <Field label="URL path" name="href" defaultValue={item?.href} required />
      <Field label="Order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <div className="admin-check-row"><Check label="Enabled" name="enabled" defaultChecked={item?.enabled ?? true} /><Check label="CTA style" name="isCta" defaultChecked={item?.isCta} /></div>
    </AdminActionForm>
  );
}

function SettingsForm({ item }: { item?: Awaited<ReturnType<typeof db.siteSettings.findFirst>> }) {
  return (
    <>
      <h2 className="admin-section-title">Company and footer</h2>
      <AdminActionForm action={saveSettingsAction} className="admin-form-grid">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <Field label="Company name" name="companyName" defaultValue={item?.companyName ?? "KIREGHA CORP"} required />
        <Field label="Contact email" name="contactEmail" defaultValue={item?.contactEmail} />
        <Field label="Contact phone" name="contactPhone" defaultValue={item?.contactPhone} />
        <Field label="Business location" name="businessLocation" defaultValue={item?.businessLocation} />
        <Field label="Logo URL" name="logoUrl" defaultValue={item?.logoUrl} />
        <Field label="Favicon URL" name="faviconUrl" defaultValue={item?.faviconUrl} />
        <Area label="Footer description" name="footerDescription" defaultValue={item?.footerDescription} />
        <Field label="Copyright text" name="copyrightText" defaultValue={item?.copyrightText} />
        <Field label="Global SEO title" name="globalSeoTitle" defaultValue={item?.globalSeoTitle} />
        <Area label="Global SEO description" name="globalSeoDescription" defaultValue={item?.globalSeoDescription} />
        <Field label="Default Open Graph image" name="defaultOgImage" defaultValue={item?.defaultOgImage} />
        <Field label="LinkedIn URL" name="social_linkedin" defaultValue={socialString(item?.socialLinks ?? {}, "linkedin")} />
        <Field label="Instagram URL" name="social_instagram" defaultValue={socialString(item?.socialLinks ?? {}, "instagram")} />
        <Field label="Facebook URL" name="social_facebook" defaultValue={socialString(item?.socialLinks ?? {}, "facebook")} />
        <Field label="X URL" name="social_x" defaultValue={socialString(item?.socialLinks ?? {}, "x")} />
        <Field label="GitHub URL" name="social_github" defaultValue={socialString(item?.socialLinks ?? {}, "github")} />
      </AdminActionForm>
    </>
  );
}

function ProcessForm({ item }: { item?: Awaited<ReturnType<typeof db.processStep.findFirst>> }) {
  return (
    <AdminActionForm action={saveProcessStepAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Number" name="number" defaultValue={item?.number} required />
      <Field label="Title" name="title" defaultValue={item?.title} required />
      <Area label="Description" name="description" defaultValue={item?.description} required />
      <Area label="Deliverables (one per line)" name="deliverables" defaultValue={item?.deliverables.join("\n")} />
      <Field label="Icon name" name="icon" defaultValue={item?.icon} />
      <Field label="Order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Check label="Enabled" name="enabled" defaultChecked={item?.enabled ?? true} />
    </AdminActionForm>
  );
}

function TeamForm({ item }: { item?: Awaited<ReturnType<typeof db.teamMember.findFirst>> }) {
  return (
    <AdminActionForm action={saveTeamMemberAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Name" name="name" defaultValue={item?.name} required />
      <Field label="Role" name="role" defaultValue={item?.role} required />
      <Area label="Biography" name="biography" defaultValue={item?.biography} />
      <Field label="Profile image URL" name="imageUrl" defaultValue={item?.imageUrl} />
      <Field label="Order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Check label="Published" name="published" defaultChecked={item?.published} />
    </AdminActionForm>
  );
}

function TestimonialForm({ item }: { item?: Awaited<ReturnType<typeof db.testimonial.findFirst>> }) {
  return (
    <AdminActionForm action={saveTestimonialAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Area label="Quote" name="quote" defaultValue={item?.quote} required />
      <Field label="Attribution" name="attribution" defaultValue={item?.attribution} required />
      <Field label="Position" name="position" defaultValue={item?.position} />
      <Field label="Company" name="company" defaultValue={item?.company} />
      <Check label="Published" name="published" defaultChecked={item?.published} />
    </AdminActionForm>
  );
}

function FaqForm({ item }: { item?: Awaited<ReturnType<typeof db.fAQ.findFirst>> }) {
  return (
    <AdminActionForm action={saveFaqAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Question" name="question" defaultValue={item?.question} required />
      <Area label="Answer" name="answer" defaultValue={item?.answer} required />
      <Field label="Order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Check label="Published" name="published" defaultChecked={item?.published ?? true} />
    </AdminActionForm>
  );
}

