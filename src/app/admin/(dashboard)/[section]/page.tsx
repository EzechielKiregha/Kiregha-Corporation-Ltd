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
  saveProductAction,
  saveJobAction,
  saveProjectAction,
  saveSettingsAction,
  saveTeamMemberAction,
  saveTestimonialAction,
  updateAdministratorRoleAction,
  updateEnquiryAction,
  updateMediaAltAction,
  saveServiceOfferAction,
  saveGalleryCategoryAction,
  saveGalleryAlbumAction,
  saveGalleryItemAction,
  savePaymentPlanAction,
  savePaymentMilestoneAction,
  saveMemberProfileRecordAction,
  saveMemberRelationshipAction,
  updateServiceEnquiryAction,
  saveMemberExpertiseAction,
  saveMemberBookAction,
} from "@/app/admin/actions";
import { MediaUploader } from "@/components/admin/media-uploader";
import { ContentDialog } from "@/components/admin/content-dialog";
import { CopyMediaUrl } from "@/components/admin/copy-media-url";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

const labels: Record<string, { title: string; description: string }> = {
  pages: { title: "Pages", description: "Edit page metadata, publication and structured sections." },
  elements: { title: "Elements", description: "Create and maintain periodic service elements." },
  projects: { title: "Projects", description: "Manage case studies and their publication state." },
  products: { title: "Products", description: "Manage owned and partner products, media and publication." },
  jobs: { title: "Dev Jobs", description: "Manage genuine vacancies, deadlines and application details." },
  enquiries: { title: "Enquiries", description: "Review and update private project submissions." },
  navigation: { title: "Navigation", description: "Manage public navigation items and calls to action." },
  media: { title: "Media", description: "Upload and manage approved website media." },
  settings: { title: "Global settings", description: "Manage brand, contact, footer and SEO defaults." },
  users: { title: "Administrators", description: "Manage allowed administrator roles." },
  process: { title: "Process", description: "Edit the engineering delivery stages." },
  team: { title: "Team", description: "Manage team profiles. Unpublished profiles remain private." },
  gallery: { title: "Gallery", description: "Manage published albums and approved gallery images." },
  marketplace: { title: "Marketplace", description: "Manage service offers, pricing and publication." },
  payments: { title: "Payment plans", description: "Manage reusable payment arrangements and milestones." },
  "service-enquiries": { title: "Service enquiries", description: "Review private service and order enquiries." },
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

function StatusBadge({ children }: { children: string }) {
  const className = children.toLowerCase().replaceAll("_", "-");
  return <span className={`admin-status-pill is-${className}`}>{children.replaceAll("_", " ").toLowerCase()}</span>;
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
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Elements · {records.length}</h2><ContentDialog title="Create element" triggerLabel="Add element" triggerClassName="admin-create-trigger"><ElementForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.symbol} · {item.title}</b><span>{item.elementName} · {item.category}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Edit ${item.title}`} triggerLabel="Edit"><ElementForm item={item} /><DeleteForm entity="element" id={item.id} /></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No elements yet</h2><p>Create your first service element to get started.</p></div>}
      </>
    );
  }

  if (section === "products") {
    const records = await db.product.findMany({ orderBy: [{ position: "asc" }, { updatedAt: "desc" }] });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Products · {records.length}</h2><ContentDialog title="Create product" description="Choose the provider carefully so ownership is clear to visitors." triggerLabel="Add product" triggerClassName="admin-create-trigger"><ProductForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.name}</b><span>{item.category ?? "Uncategorized"} · {item.source === "KIREGHA" ? "From Kiregha Corp" : item.partnerName ?? "Partner product"}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Edit ${item.name}`} triggerLabel="Edit"><ProductForm item={item} /><DeleteForm entity="product" id={item.id} /></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No products yet</h2><p>Products you add here will appear publicly only when they are published and visible.</p></div>}
      </>
    );
  }

  if (section === "jobs") {
    const records = await db.job.findMany({ orderBy: [{ position: "asc" }, { updatedAt: "desc" }] });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Vacancies · {records.length}</h2><ContentDialog title="Create vacancy" description="Publish only confirmed openings with clear application details." triggerLabel="Add vacancy" triggerClassName="admin-create-trigger"><JobForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.title}</b><span>{item.department ?? "Unassigned department"} · {item.location ?? "Location not set"}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Edit ${item.title}`} triggerLabel="Edit"><JobForm item={item} /><DeleteForm entity="job" id={item.id} /></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No vacancies yet</h2><p>Create a vacancy when recruitment is confirmed. No fictional roles will be shown publicly.</p></div>}
      </>
    );
  }

  if (section === "projects") {
    const records = await db.project.findMany({ include: { tags: true }, orderBy: [{ position: "asc" }, { updatedAt: "desc" }] });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Projects · {records.length}</h2><ContentDialog title="Create project" triggerLabel="Add project" triggerClassName="admin-create-trigger"><ProjectForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.name}</b><span>{item.industry ?? "Project"} · {item.period ?? "Period not set"} · {item.lifecycleStatus.toLowerCase().replaceAll("_", " ")}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Edit ${item.name}`} triggerLabel="Edit"><ProjectForm item={item} /><DeleteForm entity="project" id={item.id} /></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No projects yet</h2><p>Add verified portfolio work to publish it on the website.</p></div>}
      </>
    );
  }

  if (section === "pages") {
    const records = await db.page.findMany({ include: { sections: { orderBy: { position: "asc" } } }, orderBy: { updatedAt: "desc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Pages · {records.length}</h2><ContentDialog title="Create page" triggerLabel="Add page" triggerClassName="admin-create-trigger"><PageForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.title}</b><span>/{item.slug} · {item.sections.length} sections</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><Link className="admin-dialog-trigger" href={`/admin/preview/${item.slug}`}>Preview</Link><ContentDialog title={`Edit ${item.title}`} triggerLabel="Edit"><PageForm item={item} /><DeleteForm entity="page" id={item.id} /><div className="admin-subsection"><div className="admin-record-toolbar"><h3>Sections · {item.sections.length}</h3></div><PageSectionForm pageId={item.id} />{item.sections.map((entry) => <details className="admin-record admin-record-nested" key={entry.id}><summary>{entry.title || entry.type}<span>{entry.enabled ? "Enabled" : "Disabled"} · #{entry.position}</span></summary><PageSectionForm pageId={item.id} section={entry} /><DeleteForm entity="section" id={entry.id} /></details>)}</div></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No pages yet</h2><p>Create a page and add its public sections.</p></div>}
      </>
    );
  }

  if (section === "navigation") {
    const records = await db.navigationItem.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Navigation items · {records.length}</h2><ContentDialog title="Add navigation item" triggerLabel="Add item" triggerClassName="admin-create-trigger"><NavigationForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.label}</b><span>{item.href} · {item.parentId ? "Nested item" : "Top-level"}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.enabled ? "PUBLISHED" : "DRAFT"}</StatusBadge><ContentDialog title={`Edit ${item.label}`} triggerLabel="Edit"><NavigationForm item={item} /><DeleteForm entity="navigation" id={item.id} /></ContentDialog></div>
          </article>
        ))}</div> : <div className="admin-empty-state"><h2>No navigation items</h2><p>Add links to help visitors find their way around the site.</p></div>}
      </>
    );
  }

  if (section === "settings") {
    const item = await db.siteSettings.findFirst();
    return (
      <>
        <SectionHeading {...label} />
        <ContentDialog title="Global settings" description="Update site branding, contact information and search defaults." triggerLabel="Edit settings" triggerClassName="admin-create-trigger"><SettingsForm item={item} /></ContentDialog>
      </>
    );
  }

  if (section === "enquiries") {
    const records = await db.contactSubmission.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    return (
      <>
        <SectionHeading {...label} />
        <p><Link className="admin-link-button" href="/api/admin/enquiries/export">Export enquiries CSV</Link></p>
        {records.length === 0 ? <div className="admin-empty-state"><h2>No enquiries yet</h2><p>New project messages will appear here for review.</p></div> : <div className="admin-record-list">{records.map((item) => (
          <article className="admin-record-row" key={item.id}>
            <div className="admin-record-row-main"><b>{item.fullName} · {item.projectType}</b><span>{item.email} · {item.createdAt.toLocaleDateString()}</span></div>
            <div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Enquiry from ${item.fullName}`} triggerLabel="Review"><div className="admin-record-content"><p><b>Email:</b> {item.email}</p>{item.companyName ? <p><b>Company:</b> {item.companyName}</p> : null}<p><b>Preferred contact:</b> {item.preferredMethod}</p><p className="admin-long-text">{item.description}</p></div><AdminActionForm action={updateEnquiryAction} className="admin-form-grid">
                <input type="hidden" name="id" value={item.id} />
                <label className="admin-field"><span>Status</span><select name="status" defaultValue={item.status}>
                  <option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="IN_PROGRESS">In progress</option><option value="CLOSED">Closed</option>
                </select></label>
                <Area label="Internal notes" name="internalNotes" defaultValue={item.internalNotes} />
              </AdminActionForm></ContentDialog></div>
          </article>
        ))}</div>}
      </>
    );
  }

  if (section === "process") {
    const records = await db.processStep.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Delivery stages · {records.length}</h2><ContentDialog title="Add process stage" triggerLabel="Add stage" triggerClassName="admin-create-trigger"><ProcessForm /></ContentDialog></div>
        <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.number} · {item.title}</b><span>{item.enabled ? "Enabled" : "Disabled"}</span></div><div className="admin-record-actions"><ContentDialog title={`Edit ${item.title}`} triggerLabel="Edit"><ProcessForm item={item} /><DeleteForm entity="process" id={item.id} /></ContentDialog></div></article>)}</div>
      </>
    );
  }

  if (section === "gallery") {
    const [albums, items, categories, media, projects, members] = await Promise.all([
      db.galleryAlbum.findMany({ include: { category: true, coverMediaAsset: true }, orderBy: [{ position: "asc" }, { updatedAt: "desc" }] }),
      db.galleryItem.findMany({ include: { album: true, mediaAsset: true, members: { include: { member: true } } }, orderBy: { position: "asc" }, take: 100 }),
      db.galleryCategory.findMany({ orderBy: { position: "asc" } }),
      db.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }),
      db.teamMember.findMany({ orderBy: { position: "asc" } }),
      db.project.findMany({ orderBy: { position: "asc" } }),
      db.teamMember.findMany({ orderBy: { position: "asc" } }),
    ]);
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Albums · {albums.length}</h2><ContentDialog title="Create gallery album" triggerLabel="Add album" triggerClassName="admin-create-trigger"><GalleryAlbumForm categories={categories} media={media} /></ContentDialog></div>
        {albums.length ? <div className="admin-record-list">{albums.map((album) => <article className="admin-record-row" key={album.id}><div className="admin-record-row-main"><b>{album.title}</b><span>{album.category?.name ?? "Uncategorized"} · {album.location ?? "Location not set"}</span></div><div className="admin-record-actions"><StatusBadge>{album.status}</StatusBadge><ContentDialog title={`Edit ${album.title}`} triggerLabel="Edit"><GalleryAlbumForm album={album} categories={categories} media={media} /><DeleteForm entity="gallery-album" id={album.id} /></ContentDialog></div></article>)}</div> : <div className="admin-empty-state"><h2>No gallery albums</h2><p>Create an album only for confirmed, approved activity.</p></div>}
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Images · {items.length}</h2><ContentDialog title="Add gallery image" triggerLabel="Add image" triggerClassName="admin-create-trigger"><GalleryItemForm albums={albums} categories={categories} media={media} projects={projects} members={members} /></ContentDialog></div>
        {items.length ? <div className="admin-record-list">{items.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.title ?? item.album.title}</b><span>{item.published ? "Published" : "Draft"} · Consent: {item.consentConfirmed ? "confirmed" : "required"} · Rights: {item.rightsConfirmed ? "confirmed" : "required"}</span></div><div className="admin-record-actions"><StatusBadge>{item.published ? "PUBLISHED" : "DRAFT"}</StatusBadge><ContentDialog title={`Edit ${item.title ?? item.album.title}`} triggerLabel="Edit"><GalleryItemForm item={item} albums={albums} categories={categories} media={media} projects={projects} members={members} /><DeleteForm entity="gallery-item" id={item.id} /></ContentDialog></div></article>)}</div> : null}
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Categories · {categories.length}</h2><ContentDialog title="Create gallery category" triggerLabel="Add category" triggerClassName="admin-create-trigger"><GalleryCategoryForm /></ContentDialog></div>
        <div className="admin-record-list">{categories.map((category) => <article className="admin-record-row" key={category.id}><div className="admin-record-row-main"><b>{category.name}</b><span>{category.enabled ? "Enabled" : "Disabled"} · /gallery?category={category.slug}</span></div><div className="admin-record-actions"><ContentDialog title={`Edit ${category.name}`} triggerLabel="Edit"><GalleryCategoryForm category={category} /><DeleteForm entity="gallery-category" id={category.id} /></ContentDialog></div></article>)}</div>
      </>
    );
  }

  if (section === "marketplace") {
    const [records, elements] = await Promise.all([
      db.serviceOffer.findMany({ include: { elementService: true }, orderBy: [{ position: "asc" }, { updatedAt: "desc" }] }),
      db.elementService.findMany({ orderBy: { position: "asc" } }),
    ]);
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Service offers · {records.length}</h2><ContentDialog title="Create service offer" triggerLabel="Add offer" triggerClassName="admin-create-trigger"><ServiceOfferForm elements={elements} /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.title}</b><span>{item.elementService.symbol} · {item.elementService.elementName} · {item.currency} · {item.pricingMode}</span></div><div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Edit ${item.title}`} triggerLabel="Edit"><ServiceOfferForm item={item} elements={elements} /><DeleteForm entity="service-offer" id={item.id} /></ContentDialog></div></article>)}</div> : <div className="admin-empty-state"><h2>No service offers</h2><p>Create a draft offer and configure its price before publication.</p></div>}
      </>
    );
  }

  if (section === "payments") {
    const records = await db.servicePaymentPlan.findMany({ include: { milestones: { orderBy: { position: "asc" } } }, orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Payment plans · {records.length}</h2><ContentDialog title="Create payment plan" triggerLabel="Add plan" triggerClassName="admin-create-trigger"><PaymentPlanForm /></ContentDialog></div>
        {records.length ? <div className="admin-record-list">{records.map((plan) => <article className="admin-record-row" key={plan.id}><div className="admin-record-row-main"><b>{plan.name}</b><span>{plan.milestones.map((milestone) => `${milestone.percentage}% ${milestone.label}`).join(" · ")}</span></div><div className="admin-record-actions"><StatusBadge>{plan.enabled ? "PUBLISHED" : "DRAFT"}</StatusBadge><ContentDialog title={`Edit ${plan.name}`} triggerLabel="Edit"><PaymentPlanForm plan={plan} /><div className="admin-subsection"><h3>Milestones</h3><PaymentMilestoneForm planId={plan.id} />{plan.milestones.map((milestone) => <details className="admin-record admin-record-nested" key={milestone.id}><summary>{milestone.label}<span>{milestone.percentage}%</span></summary><PaymentMilestoneForm planId={plan.id} milestone={milestone} /><DeleteForm entity="payment-milestone" id={milestone.id} /></details>)}</div><DeleteForm entity="payment-plan" id={plan.id} /></ContentDialog></div></article>)}</div> : <div className="admin-empty-state"><h2>No payment plans</h2><p>The seed creates the standard arrangement.</p></div>}
      </>
    );
  }

  if (section === "service-enquiries") {
    const records = await db.serviceEnquiry.findMany({ include: { offer: true }, orderBy: { createdAt: "desc" }, take: 100 });
    return (
      <>
        <SectionHeading {...label} />
        {records.length ? <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.fullName} · {item.offer.title}</b><span>{item.email} · {item.createdAt.toLocaleDateString()} · {item.status}</span></div><div className="admin-record-actions"><StatusBadge>{item.status}</StatusBadge><ContentDialog title={`Enquiry from ${item.fullName}`} triggerLabel="Review"><div className="admin-record-content"><p><b>Email:</b> {item.email}</p>{item.phone ? <p><b>Phone:</b> {item.phone}</p> : null}{item.companyName ? <p><b>Company:</b> {item.companyName}</p> : null}<p><b>Preferred contact:</b> {item.preferredMethod}</p><p className="admin-long-text">{item.projectDescription}</p></div><AdminActionForm action={updateServiceEnquiryAction} className="admin-form-grid"><input type="hidden" name="id" value={item.id} /><label className="admin-field"><span>Status</span><select name="status" defaultValue={item.status}><option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="IN_PROGRESS">In progress</option><option value="CLOSED">Closed</option><option value="SPAM">Spam</option></select></label><Area label="Internal notes" name="internalNotes" defaultValue={item.internalNotes} /></AdminActionForm></ContentDialog></div></article>)}</div> : <div className="admin-empty-state"><h2>No service enquiries</h2><p>Marketplace enquiries are private and will appear here.</p></div>}
      </>
    );
  }

  if (section === "team") {
    const [records, projects, products, elements] = await Promise.all([
      db.teamMember.findMany({
        include: {
          experiences: { orderBy: { position: "asc" } },
          educations: { orderBy: { position: "asc" } },
          certifications: { orderBy: { position: "asc" } },
          milestones: { orderBy: { position: "asc" } },
          values: { orderBy: { position: "asc" } },
          channels: { orderBy: { position: "asc" } },
          links: { orderBy: { position: "asc" } },
          expertise: { include: { expertise: true }, orderBy: { position: "asc" } },
          books: { include: { book: true }, orderBy: { position: "asc" } },
          projects: { include: { project: true }, orderBy: { position: "asc" } },
          products: { include: { product: true }, orderBy: { position: "asc" } },
          services: { include: { element: true }, orderBy: { position: "asc" } },
        },
        orderBy: { position: "asc" },
      }),
      db.project.findMany({ orderBy: { position: "asc" } }),
      db.product.findMany({ orderBy: { position: "asc" } }),
      db.elementService.findMany({ orderBy: { position: "asc" } }),
    ]);
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Team · {records.length}</h2><ContentDialog title="Add team member" triggerLabel="Add member" triggerClassName="admin-create-trigger"><TeamForm /></ContentDialog></div>
        <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.name}</b><span>{item.role} · {item.experiences.length} experiences · {item.projects.length} projects</span></div><div className="admin-record-actions"><StatusBadge>{item.published ? "PUBLISHED" : "DRAFT"}</StatusBadge><ContentDialog title={`Edit ${item.name}`} triggerLabel="Manage profile"><TeamForm item={item} />
          <div className="admin-subsection"><h3>Biography records</h3>
            <details className="admin-record admin-record-nested"><summary>Experience · {item.experiences.length}</summary><MemberProfileRecordForm memberId={item.id} entity="experience" />{item.experiences.map((record) => <details key={record.id}><summary>{record.role}</summary><MemberProfileRecordForm memberId={item.id} entity="experience" record={record} /><DeleteForm entity="member-experience" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Education · {item.educations.length}</summary><MemberProfileRecordForm memberId={item.id} entity="education" />{item.educations.map((record) => <details key={record.id}><summary>{record.qualification}</summary><MemberProfileRecordForm memberId={item.id} entity="education" record={record} /><DeleteForm entity="member-education" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Certifications · {item.certifications.length}</summary><MemberProfileRecordForm memberId={item.id} entity="certification" />{item.certifications.map((record) => <details key={record.id}><summary>{record.name}</summary><MemberProfileRecordForm memberId={item.id} entity="certification" record={record} /><DeleteForm entity="member-certification" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Milestones · {item.milestones.length}</summary><MemberProfileRecordForm memberId={item.id} entity="milestone" />{item.milestones.map((record) => <details key={record.id}><summary>{record.year} · {record.title}</summary><MemberProfileRecordForm memberId={item.id} entity="milestone" record={record} /><DeleteForm entity="member-milestone" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Values · {item.values.length}</summary><MemberProfileRecordForm memberId={item.id} entity="value" />{item.values.map((record) => <details key={record.id}><summary>{record.title}</summary><MemberProfileRecordForm memberId={item.id} entity="value" record={record} /><DeleteForm entity="member-value" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Official channels · {item.channels.length}</summary><MemberProfileRecordForm memberId={item.id} entity="channel" />{item.channels.map((record) => <details key={record.id}><summary>{record.label}</summary><MemberProfileRecordForm memberId={item.id} entity="channel" record={record} /><DeleteForm entity="member-channel" id={record.id} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Go Further links · {item.links.length}</summary><MemberProfileRecordForm memberId={item.id} entity="link" />{item.links.map((record) => <details key={record.id}><summary>{record.label}</summary><MemberProfileRecordForm memberId={item.id} entity="link" record={record} /><DeleteForm entity="member-link" id={record.id} /></details>)}</details>
          </div>
          <div className="admin-subsection"><h3>Relationships</h3>
            <details className="admin-record admin-record-nested"><summary>Expertise · {item.expertise.length}</summary><MemberExpertiseForm memberId={item.id} />{item.expertise.map((record) => <details key={record.id}><summary>{record.expertise.name}</summary><MemberExpertiseForm memberId={item.id} record={record} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Books · {item.books.length}</summary><MemberBookForm memberId={item.id} />{item.books.map((record) => <details key={`${record.memberId}-${record.bookId}-${record.relationshipType}`}><summary>{record.book.title}</summary><MemberBookForm memberId={item.id} record={record} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Projects · {item.projects.length}</summary><MemberRelationshipForm memberId={item.id} entity="project" projects={projects} />{item.projects.map((record) => <details key={record.projectId}><summary>{record.project.name}</summary><MemberRelationshipForm memberId={item.id} entity="project" projects={projects} relationship={record} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Products · {item.products.length}</summary><MemberRelationshipForm memberId={item.id} entity="product" products={products} />{item.products.map((record) => <details key={record.productId}><summary>{record.product.name}</summary><MemberRelationshipForm memberId={item.id} entity="product" products={products} relationship={record} /></details>)}</details>
            <details className="admin-record admin-record-nested"><summary>Services · {item.services.length}</summary><MemberRelationshipForm memberId={item.id} entity="service" elements={elements} />{item.services.map((record) => <details key={record.elementId}><summary>{record.element.title}</summary><MemberRelationshipForm memberId={item.id} entity="service" elements={elements} relationship={record} /></details>)}</details>
          </div>
          <DeleteForm entity="team" id={item.id} /></ContentDialog></div></article>)}</div>
      </>
    );
  }

  if (section === "testimonials") {
    const records = await db.testimonial.findMany({ orderBy: { attribution: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">Testimonials · {records.length}</h2><ContentDialog title="Add testimonial" triggerLabel="Add testimonial" triggerClassName="admin-create-trigger"><TestimonialForm /></ContentDialog></div>
        <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.attribution}</b><span>{item.company ?? item.position ?? "Attribution"}</span></div><div className="admin-record-actions"><StatusBadge>{item.published ? "PUBLISHED" : "DRAFT"}</StatusBadge><ContentDialog title={`Edit ${item.attribution}`} triggerLabel="Edit"><TestimonialForm item={item} /><DeleteForm entity="testimonial" id={item.id} /></ContentDialog></div></article>)}</div>
      </>
    );
  }

  if (section === "faqs") {
    const records = await db.fAQ.findMany({ orderBy: { position: "asc" } });
    return (
      <>
        <SectionHeading {...label} />
        <div className="admin-record-toolbar"><h2 className="admin-section-title">FAQs · {records.length}</h2><ContentDialog title="Add FAQ" triggerLabel="Add FAQ" triggerClassName="admin-create-trigger"><FaqForm /></ContentDialog></div>
        <div className="admin-record-list">{records.map((item) => <article className="admin-record-row" key={item.id}><div className="admin-record-row-main"><b>{item.question}</b><span>{item.published ? "Published" : "Draft"}</span></div><div className="admin-record-actions"><ContentDialog title="Edit FAQ" triggerLabel="Edit"><FaqForm item={item} /><DeleteForm entity="faq" id={item.id} /></ContentDialog></div></article>)}</div>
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
            <div className="admin-media-actions">
              <CopyMediaUrl url={item.url} />
              <ContentDialog title={`Edit ${item.name}`} triggerLabel="Manage media"><AdminActionForm action={updateMediaAltAction} className="admin-form-grid"><input type="hidden" name="id" value={item.id} /><Field label="Alternative text" name="altText" defaultValue={item.altText} required /></AdminActionForm><DeleteForm entity="media" id={item.id} label="Delete image" /></ContentDialog>
            </div>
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
      <label className="admin-field">
        <span>Accent color</span>
        <select name="accent" defaultValue={item?.accent ?? ""}>
          <option value="">No accent</option>
          <option value="#1682DB">Blue · #1682DB</option>
          <option value="#D43C43">Red · #D43C43</option>
          <option value="#B96B43">Copper · #B96B43</option>
          <option value="#D8AE42">Gold · #D8AE42</option>
          <option value="#365CC5">Cobalt · #365CC5</option>
          <option value="#A7B1C0">Silver · #A7B1C0</option>
        </select>
      </label>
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

function ProductForm({ item }: { item?: Awaited<ReturnType<typeof db.product.findFirst>> }) {
  return (
    <AdminActionForm action={saveProductAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Product name" name="name" defaultValue={item?.name} required />
      <Field label="Slug" name="slug" defaultValue={item?.slug} required />
      <label className="admin-field"><span>Source</span><select name="source" defaultValue={item?.source ?? "KIREGHA"}>
        <option value="KIREGHA">Kiregha-owned</option><option value="SPONSOR_COLLAB">Sponsor or collaboration</option>
      </select></label>
      <Field label="Category" name="category" defaultValue={item?.category} />
      <Field label="Tagline" name="tagline" defaultValue={item?.tagline} />
      <Area label="Summary" name="summary" defaultValue={item?.summary} />
      <Area label="Description" name="description" defaultValue={item?.description} />
      <Area label="Intended audience" name="targetAudience" defaultValue={item?.targetAudience} />
      <Area label="Features (one per line)" name="features" defaultValue={item?.features.join("\n")} />
      <Area label="Benefits (one per line)" name="benefits" defaultValue={item?.benefits.join("\n")} />
      <Area label="Technologies (one per line)" name="technologies" defaultValue={item?.technologies.join("\n")} />
      <Field label="Partner name" name="partnerName" defaultValue={item?.partnerName} />
      <Field label="Partner website" name="partnerWebsite" defaultValue={item?.partnerWebsite} />
      <Field label="Relationship label" name="relationshipLabel" defaultValue={item?.relationshipLabel} />
      <Field label="Logo URL" name="logoUrl" defaultValue={item?.logoUrl} />
      <Field label="Cover image URL" name="coverImageUrl" defaultValue={item?.coverImageUrl} />
      <Area label="Gallery URLs (one per line)" name="gallery" defaultValue={item?.gallery.join("\n")} />
      <Field label="Product URL" name="productUrl" defaultValue={item?.productUrl} />
      <Field label="Demo URL" name="demoUrl" defaultValue={item?.demoUrl} />
      <Field label="Pricing label" name="pricingLabel" defaultValue={item?.pricingLabel} />
      <Field label="Call-to-action label" name="ctaLabel" defaultValue={item?.ctaLabel} />
      <Field label="Call-to-action URL" name="ctaUrl" defaultValue={item?.ctaUrl} />
      <StatusField defaultValue={item?.status ?? "DRAFT"} />
      <Field label="Display order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <Field label="Open Graph image" name="ogImage" defaultValue={item?.ogImage} />
      <div className="admin-check-row"><Check label="Visible" name="visible" defaultChecked={item?.visible ?? true} /><Check label="Featured" name="featured" defaultChecked={item?.featured} /><Check label="No index" name="noIndex" defaultChecked={item?.noIndex} /></div>
    </AdminActionForm>
  );
}

function JobForm({ item }: { item?: Awaited<ReturnType<typeof db.job.findFirst>> }) {
  return (
    <AdminActionForm action={saveJobAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Job title" name="title" defaultValue={item?.title} required />
      <Field label="Slug" name="slug" defaultValue={item?.slug} required />
      <Field label="Department" name="department" defaultValue={item?.department} />
      <Field label="Position level" name="positionLevel" defaultValue={item?.positionLevel} />
      <Field label="Employment type" name="employmentType" defaultValue={item?.employmentType} />
      <Field label="Workplace type" name="workplaceType" defaultValue={item?.workplaceType} />
      <Field label="Location" name="location" defaultValue={item?.location} />
      <Field label="Experience level" name="experienceLevel" defaultValue={item?.experienceLevel} />
      <Field label="Positions available" name="positionsAvailable" type="number" defaultValue={item?.positionsAvailable ?? 1} />
      <Area label="Summary" name="summary" defaultValue={item?.summary} />
      <Field label="Cover image URL" name="coverImageUrl" defaultValue={item?.coverImageUrl} />
      <Area label="Description" name="description" defaultValue={item?.description} />
      <Area label="Responsibilities (one per line)" name="responsibilities" defaultValue={item?.responsibilities.join("\n")} />
      <Area label="Requirements (one per line)" name="requirements" defaultValue={item?.requirements.join("\n")} />
      <Area label="Preferred qualifications (one per line)" name="preferredQualifications" defaultValue={item?.preferredQualifications.join("\n")} />
      <Area label="Skills (one per line)" name="skills" defaultValue={item?.skills.join("\n")} />
      <Area label="Benefits (one per line)" name="benefits" defaultValue={item?.benefits.join("\n")} />
      <Field label="Salary range" name="salaryRange" defaultValue={item?.salaryRange} />
      <Field label="Application deadline" name="applicationDeadline" type="datetime-local" defaultValue={item?.applicationDeadline ? item.applicationDeadline.toISOString().slice(0,16) : ""} />
      <Field label="Application email" name="applicationEmail" type="email" defaultValue={item?.applicationEmail} />
      <Field label="Application URL" name="applicationUrl" defaultValue={item?.applicationUrl} />
      <Area label="Application instructions" name="applicationInstructions" defaultValue={item?.applicationInstructions} />
      <label className="admin-field"><span>Job status</span><select name="status" defaultValue={item?.status ?? "DRAFT"}>
        <option value="DRAFT">Draft</option><option value="OPEN">Open</option><option value="CLOSED">Closed</option><option value="ARCHIVED">Archived</option>
      </select></label>
      <Field label="Display order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <Check label="Featured" name="featured" defaultChecked={item?.featured} />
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
      <Field label="Period" name="period" defaultValue={item?.period} />
      <Field label="Role" name="role" defaultValue={item?.role} />
      <label className="admin-field"><span>Lifecycle status</span><select name="lifecycleStatus" defaultValue={item?.lifecycleStatus ?? "CONCEPT"}>
        <option value="LIVE">Live</option><option value="DELIVERED">Delivered</option><option value="IN_DEVELOPMENT">In development</option><option value="ACADEMIC_PROTOTYPE">Academic prototype</option><option value="ARCHIVED_PROJECT">Archived project</option><option value="CONCEPT">Concept</option>
      </select></label>
      <label className="admin-field"><span>Engagement type</span><select name="engagementType" defaultValue={item?.engagementType ?? "INDEPENDENT_PROJECT"}>
        <option value="CLIENT_PROJECT">Client project</option><option value="COLLABORATIVE_PROJECT">Collaborative project</option><option value="INDEPENDENT_PROJECT">Independent project</option><option value="ACADEMIC_PROJECT">Academic project</option><option value="ARCHIVED_PROJECT">Archived project</option>
      </select></label>
      <Area label="Summary" name="summary" defaultValue={item?.summary} required />
      <Area label="Challenge" name="challenge" defaultValue={item?.challenge} />
      <Area label="Solution" name="solution" defaultValue={item?.solution} />
      <Area label="Implementation" name="implementation" defaultValue={item?.implementation} />
      <Area label="Context" name="context" defaultValue={item?.context} />
      <Area label="Constraints (one per line)" name="constraints" defaultValue={item?.constraints.join("\n")} />
      <Area label="Responsibilities (one per line)" name="responsibilities" defaultValue={item?.responsibilities.join("\n")} />
      <Area label="Architecture" name="architecture" defaultValue={item?.architecture} />
      <Area label="Implementation steps (one per line)" name="implementationSteps" defaultValue={item?.implementationSteps.join("\n")} />
      <Area label="Completed work (one per line)" name="completedWork" defaultValue={item?.completedWork.join("\n")} />
      <Area label="Remaining work (one per line)" name="remainingWork" defaultValue={item?.remainingWork.join("\n")} />
      <Area label="Lessons (one per line)" name="lessons" defaultValue={item?.lessons.join("\n")} />
      <Area label="Highlights (one per line)" name="highlights" defaultValue={item?.highlights.join("\n")} />
      <Area label="Technologies (one per line)" name="technologies" defaultValue={item?.technologies.join("\n")} />
      <Area label="Image URLs (one per line)" name="images" defaultValue={item?.images.join("\n")} />
      <Area label="Verified outcomes (one per line)" name="outcomes" defaultValue={item?.outcomes.join("\n")} />
      <Area label="Tags (one per line)" name="tags" defaultValue={item?.tags.map((tag) => tag.name).join("\n")} />
      <Field label="Project URL" name="projectUrl" defaultValue={item?.projectUrl} />
      <Field label="GitHub URL" name="githubUrl" defaultValue={item?.githubUrl} />
      <Field label="Cover image URL" name="coverImageUrl" defaultValue={item?.coverImageUrl} />
      <Area label="Gallery URLs (one per line)" name="gallery" defaultValue={item?.gallery.join("\n")} />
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
        {["Hero", "RichText", "Stats", "Marquee", "ElementGrid", "Process", "ProjectGrid", "FeatureGrid", "TeamGrid", "Testimonials", "CTA", "FAQ", "Contact", "ProductGrid", "PartnerProductGrid", "CompanyProductGrid", "JobList"].map((type) => <option key={type}>{type}</option>)}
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
      <Field label="Parent item ID (leave blank for top level)" name="parentId" defaultValue={item?.parentId} />
      <Field label="Icon name" name="icon" defaultValue={item?.icon} />
      <Area label="Description" name="description" defaultValue={item?.description} />
      <div className="admin-check-row"><Check label="Enabled" name="enabled" defaultChecked={item?.enabled ?? true} /><Check label="CTA style" name="isCta" defaultChecked={item?.isCta} /><Check label="Open in new tab" name="openInNewTab" defaultChecked={item?.openInNewTab} /></div>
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
        <Field label="Marketplace and company email" name="companyEmail" defaultValue={item?.companyEmail ?? item?.contactEmail} />
        <Field label="Contact phone" name="contactPhone" defaultValue={item?.contactPhone} />
        <Field label="Company WhatsApp" name="companyWhatsApp" defaultValue={item?.companyWhatsApp} />
        <Field label="Company phone" name="companyPhone" defaultValue={item?.companyPhone} />
        <Field label="Business location" name="businessLocation" defaultValue={item?.businessLocation} />
        <Field label="Company location" name="companyLocation" defaultValue={item?.companyLocation} />
        <Field label="Marketplace currency" name="marketplaceCurrency" defaultValue={item?.marketplaceCurrency ?? "USD"} />
        <Area label="Contact instructions" name="contactInstructions" defaultValue={item?.contactInstructions} />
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
        <div className="admin-check-row"><Check label="Gallery enabled" name="galleryEnable" defaultChecked={item?.galleryEnable ?? true} /><Check label="Marketplace enabled" name="marketplaceEnable" defaultChecked={item?.marketplaceEnable ?? true} /><Check label="Member profiles enabled" name="memberProfilesEnable" defaultChecked={item?.memberProfilesEnable ?? true} /></div>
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

function GalleryCategoryForm({ category }: { category?: { id: string; name: string; slug: string; position: number; enabled: boolean } }) {
  return (
    <AdminActionForm action={saveGalleryCategoryAction} className="admin-form-grid">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}
      <Field label="Category name" name="name" defaultValue={category?.name} required />
      <Field label="URL slug" name="slug" defaultValue={category?.slug} required />
      <Field label="Position" name="position" type="number" defaultValue={category?.position ?? 0} />
      <Check label="Enabled" name="enabled" defaultChecked={category?.enabled ?? true} />
    </AdminActionForm>
  );
}

type GalleryAlbumFormRecord = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  categoryId: string | null;
  date: Date | null;
  location: string | null;
  coverMediaAssetId: string | null;
  featured: boolean;
  status: string;
  visible: boolean;
  position: number;
  seoTitle: string | null;
  seoDescription: string | null;
  noIndex: boolean;
};

function GalleryAlbumForm({ album, categories, media }: {
  album?: GalleryAlbumFormRecord;
  categories: { id: string; name: string }[];
  media: { id: string; name: string }[];
}) {
  return (
    <AdminActionForm action={saveGalleryAlbumAction} className="admin-form-grid">
      {album ? <input type="hidden" name="id" value={album.id} /> : null}
      <Field label="Album title" name="title" defaultValue={album?.title} required />
      <Field label="URL slug" name="slug" defaultValue={album?.slug} required />
      <Area label="Description" name="description" defaultValue={album?.description} />
      <label className="admin-field"><span>Category</span><select name="categoryId" defaultValue={album?.categoryId ?? ""}><option value="">Uncategorized</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
      <Field label="Date" name="date" type="date" defaultValue={album?.date ? album.date.toISOString().slice(0, 10) : ""} />
      <Field label="Location" name="location" defaultValue={album?.location} />
      <label className="admin-field"><span>Cover media</span><select name="coverMediaAssetId" defaultValue={album?.coverMediaAssetId ?? ""}><option value="">No cover</option>{media.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
      <StatusField defaultValue={album?.status ?? "DRAFT"} />
      <Field label="Position" name="position" type="number" defaultValue={album?.position ?? 0} />
      <Field label="SEO title" name="seoTitle" defaultValue={album?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={album?.seoDescription} />
      <div className="admin-check-row"><Check label="Featured" name="featured" defaultChecked={album?.featured} /><Check label="Visible" name="visible" defaultChecked={album?.visible ?? true} /><Check label="No index" name="noIndex" defaultChecked={album?.noIndex} /></div>
    </AdminActionForm>
  );
}

type GalleryItemFormRecord = {
  id: string;
  albumId: string;
  mediaAssetId: string;
  title: string | null;
  caption: string | null;
  altText: string | null;
  categoryId: string | null;
  capturedAt: Date | null;
  featured: boolean;
  published: boolean;
  position: number;
  consentConfirmed: boolean;
  rightsConfirmed: boolean;
  projectId: string | null;
  members: { memberId: string }[];
};

function GalleryItemForm({ item, albums, categories, media, projects, members }: {
  item?: GalleryItemFormRecord;
  albums: { id: string; title: string }[];
  categories: { id: string; name: string }[];
  media: { id: string; name: string }[];
  projects: { id: string; name: string }[];
  members: { id: string; name: string }[];
}) {
  return (
    <AdminActionForm action={saveGalleryItemAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <label className="admin-field"><span>Album</span><select name="albumId" defaultValue={item?.albumId ?? ""} required>{albums.map((album) => <option value={album.id} key={album.id}>{album.title}</option>)}</select></label>
      <label className="admin-field"><span>Media asset</span><select name="mediaAssetId" defaultValue={item?.mediaAssetId ?? ""} required>{media.map((asset) => <option value={asset.id} key={asset.id}>{asset.name}</option>)}</select></label>
      <Field label="Title" name="title" defaultValue={item?.title} />
      <Area label="Caption" name="caption" defaultValue={item?.caption} />
      <Area label="Alternative text" name="altText" defaultValue={item?.altText} />
      <label className="admin-field"><span>Category</span><select name="categoryId" defaultValue={item?.categoryId ?? ""}><option value="">No category</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
      <label className="admin-field"><span>Project</span><select name="projectId" defaultValue={item?.projectId ?? ""}><option value="">No project</option>{projects.map((project) => <option value={project.id} key={project.id}>{project.name}</option>)}</select></label>
      <Field label="Captured at" name="capturedAt" type="date" defaultValue={item?.capturedAt ? item.capturedAt.toISOString().slice(0, 10) : ""} />
      <div className="admin-check-row"><span>Tagged members</span>{members.map((member) => <label className="admin-check" key={member.id}><input type="checkbox" name="memberIds" value={member.id} defaultChecked={item?.members.some((tag) => tag.memberId === member.id)} /><span>{member.name}</span></label>)}</div>
      <Field label="Position" name="position" type="number" defaultValue={item?.position ?? 0} />
      <div className="admin-check-row"><Check label="Featured" name="featured" defaultChecked={item?.featured} /><Check label="Published" name="published" defaultChecked={item?.published} /><Check label="Consent confirmed" name="consentConfirmed" defaultChecked={item?.consentConfirmed} /><Check label="Rights confirmed" name="rightsConfirmed" defaultChecked={item?.rightsConfirmed} /></div>
    </AdminActionForm>
  );
}

function PaymentPlanForm({ plan }: { plan?: { id: string; name: string; description: string | null; isDefault: boolean; enabled: boolean; position: number } }) {
  return (
    <AdminActionForm action={savePaymentPlanAction} className="admin-form-grid">
      {plan ? <input type="hidden" name="id" value={plan.id} /> : null}
      <Field label="Plan name" name="name" defaultValue={plan?.name} required />
      <Area label="Description" name="description" defaultValue={plan?.description} />
      <Field label="Position" name="position" type="number" defaultValue={plan?.position ?? 0} />
      <div className="admin-check-row"><Check label="Default plan" name="isDefault" defaultChecked={plan?.isDefault} /><Check label="Enabled" name="enabled" defaultChecked={plan?.enabled ?? true} /></div>
    </AdminActionForm>
  );
}

function PaymentMilestoneForm({ planId, milestone }: { planId: string; milestone?: { id: string; label: string; percentage: number; description: string | null; isConditionalDiscount: boolean; conditionText: string | null; position: number } }) {
  return (
    <AdminActionForm action={savePaymentMilestoneAction} className="admin-form-grid">
      <input type="hidden" name="paymentPlanId" value={planId} />
      {milestone ? <input type="hidden" name="id" value={milestone.id} /> : null}
      <Field label="Milestone label" name="label" defaultValue={milestone?.label} required />
      <Field label="Percentage" name="percentage" type="number" defaultValue={milestone?.percentage ?? 0} required />
      <Area label="Description" name="description" defaultValue={milestone?.description} />
      <Area label="Conditional discount text" name="conditionText" defaultValue={milestone?.conditionText} />
      <Field label="Position" name="position" type="number" defaultValue={milestone?.position ?? 0} />
      <Check label="Conditional discount" name="isConditionalDiscount" defaultChecked={milestone?.isConditionalDiscount} />
    </AdminActionForm>
  );
}

function MemberExpertiseForm({ memberId, record }: { memberId: string; record?: unknown }) {
  return (
    <AdminActionForm action={saveMemberExpertiseAction} className="admin-form-grid">
      <input type="hidden" name="memberId" value={memberId} />
      <Field label="Expertise name" name="name" defaultValue={record && typeof record === "object" && "expertise" in record && typeof record.expertise === "object" && record.expertise && "name" in record.expertise ? String(record.expertise.name ?? "") : ""} required />
      <Field label="Category" name="category" defaultValue={record && typeof record === "object" && "expertise" in record && typeof record.expertise === "object" && record.expertise && "category" in record.expertise ? String(record.expertise.category ?? "") : ""} />
      <Area label="Description" name="description" defaultValue={record && typeof record === "object" && "description" in record ? String(record.description ?? "") : ""} />
      <Field label="Skill level" name="skillLevel" defaultValue={record && typeof record === "object" && "skillLevel" in record ? String(record.skillLevel ?? "") : ""} />
      <Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} />
      <Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
    </AdminActionForm>
  );
}

function MemberBookForm({ memberId, record }: { memberId: string; record?: unknown }) {
  return (
    <AdminActionForm action={saveMemberBookAction} className="admin-form-grid">
      <input type="hidden" name="memberId" value={memberId} />
      <Field label="Book title" name="title" defaultValue={record && typeof record === "object" && "book" in record && typeof record.book === "object" && record.book && "title" in record.book ? String(record.book.title ?? "") : ""} required />
      <Field label="Author" name="author" defaultValue={record && typeof record === "object" && "book" in record && typeof record.book === "object" && record.book && "author" in record.book ? String(record.book.author ?? "") : ""} />
      <Field label="Cover URL" name="coverUrl" defaultValue={record && typeof record === "object" && "book" in record && typeof record.book === "object" && record.book && "coverUrl" in record.book ? String(record.book.coverUrl ?? "") : ""} />
      <Field label="Book URL" name="linkUrl" defaultValue={record && typeof record === "object" && "book" in record && typeof record.book === "object" && record.book && "linkUrl" in record.book ? String(record.book.linkUrl ?? "") : ""} />
      <Field label="ISBN" name="isbn" defaultValue={record && typeof record === "object" && "book" in record && typeof record.book === "object" && record.book && "isbn" in record.book ? String(record.book.isbn ?? "") : ""} />
      <label className="admin-field"><span>Relationship</span><select name="relationshipType" defaultValue={record && typeof record === "object" && "relationshipType" in record ? String(record.relationshipType) : "READ"}><option value="READ">Read</option><option value="AUTHORED">Authored</option><option value="RECOMMENDED">Recommended</option></select></label>
      <Area label="Note" name="note" defaultValue={record && typeof record === "object" && "note" in record ? String(record.note ?? "") : ""} />
      <Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} />
      <Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
    </AdminActionForm>
  );
}

function MemberProfileRecordForm({ memberId, entity, record }: {
  memberId: string;
  entity: "experience" | "education" | "certification" | "milestone" | "value" | "channel" | "link";
  record?: unknown;
}) {
  return (
    <AdminActionForm action={saveMemberProfileRecordAction} className="admin-form-grid">
      <input type="hidden" name="memberId" value={memberId} />
      <input type="hidden" name="entity" value={entity} />
      {record && typeof record === "object" && "id" in record ? <input type="hidden" name="id" value={String(record.id)} /> : null}
      {entity === "experience" ? <>
        <Field label="Role" name="role" defaultValue={record && typeof record === "object" && "role" in record ? String(record.role ?? "") : ""} required />
        <Field label="Organization" name="organization" defaultValue={record && typeof record === "object" && "organization" in record ? String(record.organization ?? "") : ""} required />
        <Field label="Location" name="location" defaultValue={record && typeof record === "object" && "location" in record ? String(record.location ?? "") : ""} />
        <Area label="Description" name="description" defaultValue={record && typeof record === "object" && "description" in record ? String(record.description ?? "") : ""} />
        <Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} />
        <Check label="Current role" name="current" defaultChecked={Boolean(record && typeof record === "object" && "current" in record && record.current)} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
      {entity === "education" ? <>
        <Field label="Institution" name="institution" defaultValue={record && typeof record === "object" && "institution" in record ? String(record.institution ?? "") : ""} required /><Field label="Qualification" name="qualification" defaultValue={record && typeof record === "object" && "qualification" in record ? String(record.qualification ?? "") : ""} required /><Field label="Period" name="period" defaultValue={record && typeof record === "object" && "period" in record ? String(record.period ?? "") : ""} /><Area label="Details" name="details" defaultValue={record && typeof record === "object" && "details" in record ? String(record.details ?? "") : ""} /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
      {entity === "certification" ? <>
        <Field label="Name" name="name" defaultValue={record && typeof record === "object" && "name" in record ? String(record.name ?? "") : ""} required /><Field label="Issuer" name="issuer" defaultValue={record && typeof record === "object" && "issuer" in record ? String(record.issuer ?? "") : ""} required /><Field label="Credential URL" name="credentialUrl" defaultValue={record && typeof record === "object" && "credentialUrl" in record ? String(record.credentialUrl ?? "") : ""} /><Area label="Description" name="description" defaultValue={record && typeof record === "object" && "description" in record ? String(record.description ?? "") : ""} /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
      {entity === "milestone" ? <>
        <Field label="Year" name="year" defaultValue={record && typeof record === "object" && "year" in record ? String(record.year ?? "") : ""} required /><Field label="Title" name="title" defaultValue={record && typeof record === "object" && "title" in record ? String(record.title ?? "") : ""} required /><Area label="Description" name="description" defaultValue={record && typeof record === "object" && "description" in record ? String(record.description ?? "") : ""} /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
      {entity === "value" ? <>
        <Field label="Value" name="title" defaultValue={record && typeof record === "object" && "title" in record ? String(record.title ?? "") : ""} required /><Area label="Description" name="description" defaultValue={record && typeof record === "object" && "description" in record ? String(record.description ?? "") : ""} /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
      {entity === "channel" ? <>
        <Field label="Label" name="label" defaultValue={record && typeof record === "object" && "label" in record ? String(record.label ?? "") : ""} required /><Field label="URL" name="url" defaultValue={record && typeof record === "object" && "url" in record ? String(record.url ?? "") : ""} required /><Field label="Icon" name="icon" defaultValue={record && typeof record === "object" && "icon" in record ? String(record.icon ?? "") : ""} /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Public" name="public" defaultChecked={Boolean(record && typeof record === "object" && "public" in record ? record.public : true)} />
      </> : null}
      {entity === "link" ? <>
        <Field label="Label" name="label" defaultValue={record && typeof record === "object" && "label" in record ? String(record.label ?? "") : ""} required /><Field label="URL" name="url" defaultValue={record && typeof record === "object" && "url" in record ? String(record.url ?? "") : ""} required /><Field label="Position" name="position" type="number" defaultValue={record && typeof record === "object" && "position" in record ? Number(record.position ?? 0) : 0} /><Check label="Visible" name="visible" defaultChecked={Boolean(record && typeof record === "object" && "visible" in record ? record.visible : true)} />
      </> : null}
    </AdminActionForm>
  );
}

function MemberRelationshipForm({ memberId, entity, projects, products, elements, relationship }: {
  memberId: string;
  entity: "project" | "product" | "service";
  projects?: { id: string; name: string }[];
  products?: { id: string; name: string }[];
  elements?: { id: string; title: string }[];
  relationship?: unknown;
}) {
  return (
    <AdminActionForm action={saveMemberRelationshipAction} className="admin-form-grid">
      <input type="hidden" name="memberId" value={memberId} /><input type="hidden" name="entity" value={entity} />
      {entity === "project" ? <><label className="admin-field"><span>Project</span><select name="projectId" defaultValue={relationship && typeof relationship === "object" && "projectId" in relationship ? String(relationship.projectId) : ""}>{projects?.map((project) => <option value={project.id} key={project.id}>{project.name}</option>)}</select></label><Field label="Contribution role" name="contributionRole" defaultValue={relationship && typeof relationship === "object" && "contributionRole" in relationship ? String(relationship.contributionRole ?? "") : ""} /><Area label="Contribution description" name="contributionDescription" defaultValue={relationship && typeof relationship === "object" && "contributionDescription" in relationship ? String(relationship.contributionDescription ?? "") : ""} /><Check label="Featured" name="featured" defaultChecked={Boolean(relationship && typeof relationship === "object" && "featured" in relationship && relationship.featured)} /><Check label="Visible" name="visible" defaultChecked={Boolean(relationship && typeof relationship === "object" && "visible" in relationship ? relationship.visible : true)} /></> : null}
      {entity === "product" ? <><label className="admin-field"><span>Product</span><select name="productId" defaultValue={relationship && typeof relationship === "object" && "productId" in relationship ? String(relationship.productId) : ""}>{products?.map((product) => <option value={product.id} key={product.id}>{product.name}</option>)}</select></label><Field label="Relationship type" name="relationshipType" defaultValue={relationship && typeof relationship === "object" && "relationshipType" in relationship ? String(relationship.relationshipType ?? "") : ""} required /><Area label="Description" name="description" defaultValue={relationship && typeof relationship === "object" && "description" in relationship ? String(relationship.description ?? "") : ""} /><Check label="Visible" name="visible" defaultChecked={Boolean(relationship && typeof relationship === "object" && "visible" in relationship ? relationship.visible : true)} /></> : null}
      {entity === "service" ? <><label className="admin-field"><span>Service element</span><select name="elementId" defaultValue={relationship && typeof relationship === "object" && "elementId" in relationship ? String(relationship.elementId) : ""}>{elements?.map((element) => <option value={element.id} key={element.id}>{element.title}</option>)}</select></label><Area label="Contribution" name="contribution" defaultValue={relationship && typeof relationship === "object" && "contribution" in relationship ? String(relationship.contribution ?? "") : ""} /><Check label="Visible" name="visible" defaultChecked={Boolean(relationship && typeof relationship === "object" && "visible" in relationship ? relationship.visible : true)} /></> : null}
    </AdminActionForm>
  );
}

function ServiceOfferForm({ item, elements }: {
  item?: Awaited<ReturnType<typeof db.serviceOffer.findFirst>>;
  elements: Awaited<ReturnType<typeof db.elementService.findMany>>;
}) {
  return (
    <AdminActionForm action={saveServiceOfferAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Offer title" name="title" defaultValue={item?.title} required />
      <Field label="URL slug" name="slug" defaultValue={item?.slug} required />
      <label className="admin-field"><span>Periodic element</span><select name="elementServiceId" defaultValue={item?.elementServiceId ?? ""} required>{elements.map((element) => <option value={element.id} key={element.id}>{element.symbol} · {element.elementName}</option>)}</select></label>
      <Area label="Short description" name="shortDescription" defaultValue={item?.shortDescription} required />
      <Area label="Detailed description" name="description" defaultValue={item?.description} />
      <Area label="Scope" name="scope" defaultValue={item?.scope} />
      <Area label="Deliverables (one per line)" name="deliverables" defaultValue={item?.deliverables.join("\n")} />
      <Area label="Requirements (one per line)" name="requirements" defaultValue={item?.requirements.join("\n")} />
      <Area label="Working process (one per line)" name="process" defaultValue={item?.process.join("\n")} />
      <Field label="Estimated duration" name="estimatedDuration" defaultValue={item?.estimatedDuration} />
      <Field label="Service category" name="category" defaultValue={item?.category} />
      <Field label="Cover image URL" name="coverImage" defaultValue={item?.coverImage} />
      <Field label="Currency" name="currency" defaultValue={item?.currency ?? "USD"} />
      <label className="admin-field"><span>Pricing mode</span><select name="pricingMode" defaultValue={item?.pricingMode ?? "REQUEST_QUOTE"}><option value="FIXED">Fixed</option><option value="STARTING_AT">Starting at</option><option value="RANGE">Range</option><option value="REQUEST_QUOTE">Request quote</option></select></label>
      <Field label="Fixed amount" name="priceAmount" type="number" defaultValue={item?.priceAmount?.toString()} />
      <Field label="Minimum price" name="minimumPrice" type="number" defaultValue={item?.minimumPrice?.toString()} />
      <Field label="Maximum price" name="maximumPrice" type="number" defaultValue={item?.maximumPrice?.toString()} />
      <label className="admin-field"><span>Negotiability</span><select name="negotiability" defaultValue={item?.negotiability ?? "NEGOTIABLE"}><option value="NEGOTIABLE">Negotiable</option><option value="NON_NEGOTIABLE">Non-negotiable</option></select></label>
      <StatusField defaultValue={item?.status ?? "DRAFT"} />
      <Field label="Display order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <div className="admin-check-row"><Check label="Visible" name="visible" defaultChecked={item?.visible ?? false} /><Check label="Featured" name="featured" defaultChecked={item?.featured} /><Check label="No index" name="noIndex" defaultChecked={item?.noIndex} /></div>
    </AdminActionForm>
  );
}

function TeamForm({ item }: { item?: Awaited<ReturnType<typeof db.teamMember.findFirst>> }) {
  return (
    <AdminActionForm action={saveTeamMemberAction} className="admin-form-grid">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}
      <Field label="Name" name="name" defaultValue={item?.name} required />
      <Field label="Unique URL slug" name="slug" defaultValue={item?.slug} />
      <Field label="Role" name="role" defaultValue={item?.role} required />
      <Field label="Professional headline" name="professionalHeadline" defaultValue={item?.professionalHeadline} />
      <Field label="Hero title" name="heroTitle" defaultValue={item?.heroTitle} />
      <Area label="Hero subtitle" name="heroSubtitle" defaultValue={item?.heroSubtitle} />
      <Area label="Short biography" name="shortBiography" defaultValue={item?.shortBiography} />
      <Area label="Biography" name="biography" defaultValue={item?.biography} />
      <Field label="Profile image URL" name="imageUrl" defaultValue={item?.imageUrl} />
      <Field label="Cover image URL" name="coverImage" defaultValue={item?.coverImage} />
      <Field label="Location" name="location" defaultValue={item?.location} />
      <Field label="Availability" name="availability" defaultValue={item?.availability} />
      <Field label="Order" name="position" type="number" defaultValue={item?.position ?? 0} />
      <Field label="SEO title" name="seoTitle" defaultValue={item?.seoTitle} />
      <Area label="SEO description" name="seoDescription" defaultValue={item?.seoDescription} />
      <div className="admin-check-row"><Check label="Founder" name="founder" defaultChecked={item?.founder} /><Check label="Profile visible" name="profileVisibility" defaultChecked={item?.profileVisibility ?? true} /><Check label="Published" name="published" defaultChecked={item?.published} /><Check label="No index" name="noIndex" defaultChecked={item?.noIndex} /></div>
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

