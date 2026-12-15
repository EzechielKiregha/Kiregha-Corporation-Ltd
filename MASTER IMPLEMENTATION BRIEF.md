# MASTER IMPLEMENTATION BRIEF
## KIREGHA CORP — ELEMENTS OF PROGRESS

You are acting as a Senior Software Architect, Senior Full-Stack Engineer, Creative Director, Brand Designer, UI/UX Engineer and Security Engineer.

Your assignment is to design and implement a premium, production-ready corporate website and its private content-management system for **Kiregha Corp**, a software engineering and digital solutions company.

This is not a generic agency template. Build a distinctive, editorial-quality digital experience with a strong Congolese identity, mineral-inspired visual language, modern software engineering aesthetics, rich interactions and a properly secured backend.

The project will be deployed to Vercel for testing and eventual production.

---

# 1. REFERENCE WEBSITE AND DESIGN RESEARCH

Primary visual and UX reference:

https://www.sevenxhq.com/

Study the publicly available pages:

- https://www.sevenxhq.com/
- https://www.sevenxhq.com/services
- https://www.sevenxhq.com/work
- https://www.sevenxhq.com/story

Analyze the following characteristics:

1. Homepage composition and headline hierarchy.
2. Navigation and menu interactions.
3. Typography and spacing.
4. Hero composition and visual storytelling.
5. Animated text and marquee treatments.
6. Scroll-triggered sections.
7. Service presentation.
8. Four-stage delivery process.
9. Case study presentation.
10. Company storytelling.
11. Project enquiry experience.
12. Footer composition.
13. Responsive behaviour.
14. Interaction feedback and page transitions.

Use SevenX as a source of design inspiration, not as a source-code or asset repository.

DO NOT:
- Copy its source code.
- Reproduce its logo or branding.
- Copy its exact written content.
- Download and reuse its copyrighted photographs or illustrations.
- Create a pixel-for-pixel clone.
- Use its company name or identity anywhere in the finished project.

The objective is to achieve a similar level of sophistication, interaction quality, information hierarchy and professional polish while creating a genuinely original Kiregha Corp experience.

If browser inspection is available, inspect the reference website directly. If it is unavailable, use the reference URL and the supplied design requirements without pretending that unverified visual details are known.

# 2. FIRST TASK: INSPECT THE EXISTING REPOSITORY

Before writing code, inspect the complete existing workspace.

Identify:

- Current project structure.
- Existing Next.js version.
- React version.
- TypeScript configuration.
- Package manager and lockfile.
- Tailwind version.
- Existing shadcn/ui configuration.
- Existing authentication implementation.
- Database configuration.
- Prisma or other ORM version.
- Existing environment variables.
- Existing components and design tokens.
- Existing deployment configuration.
- Git status and existing changes.

IMPORTANT:

Do not blindly replace the existing project.

Preserve working configurations and dependencies wherever possible. Do not delete existing components without understanding their purpose.

If the project is already initialized, extend its architecture.

If it is empty, create a clean Next.js App Router project.

Before introducing a dependency, establish whether an existing dependency already provides the required functionality.

Use the official documentation for the installed major versions of Next.js, Prisma and other libraries. Do not mix incompatible versions or copy outdated examples.

After the inspection, produce a concise implementation plan and proceed with implementation. Do not stop at providing recommendations.

# 3. BRAND IDENTITY

Company name:

KIREGHA CORP

Brand concept:

ELEMENTS OF PROGRESS

Brand positioning:

Kiregha Corp is a software engineering and digital solutions company building modern digital products, business platforms, intelligent systems and scalable technology infrastructure.

The brand should express:

- Technical excellence.
- Innovation.
- Creativity.
- Engineering discipline.
- African ambition.
- Reliability.
- Global standards.
- Opportunity through technology.
- Long-term partnerships.

The Democratic Republic of Congo is an important part of the brand identity.

Represent the DRC through a sophisticated blend of its national colours and the visual language of its mineral resources.

Do not use stereotypical African design patterns or make the website look like a tourism or mining company.

The result must feel like a contemporary international technology company with an unmistakable Congolese identity.

## 3.1 Colour palette

Create a centralized design-token system using CSS variables.

Primary background:
#080B12

Secondary background:
#101725

Elevated surfaces:
#172236

Primary text:
#F5F3ED

Secondary text:
#A7B1C0

DRC-inspired electric blue:
#1682DB

Cobalt blue:
#365CC5

Copper:
#B96B43

Mineral gold:
#D8AE42

DRC-inspired red:
#D43C43

Use:
- Graphite and obsidian for the main background.
- Electric and cobalt blue for primary visual accents.
- Gold for important highlights.
- Copper for warm mineral-inspired details.
- Red for restrained emphasis and energy.
- Warm ivory for readable light sections.

The interface should not look like a simple black-and-blue developer portfolio.

Use contrasting light editorial sections where appropriate.

Avoid making every element colorful. Build a controlled colour hierarchy.

## 3.2 Visual language

Introduce original visual motifs:

- Mineral crystal structures.
- Geometric crystal formations.
- Geological layers and cross-sections.
- Metallic reflections.
- Cobalt-inspired gradients.
- Copper and gold details.
- Subtle diagonal line treatments inspired by the DRC flag.
- Atomic number and periodic-table references.
- Grid-based technical diagrams.
- Fine borders and editorial separators.

Use CSS-generated patterns, SVG illustrations and original visual components where appropriate.

Use properly licensed external photographs or original artwork for mineral imagery.

Avoid excessive stock photographs of generic people using laptops.

The visual narrative should focus on engineering, technology, digital products and mineral-inspired abstract forms.

## 3.3 Typography

Use a distinctive typography pairing.

Preferred direction:
- Space Grotesk for display headings.
- Manrope for body text and supporting information.

Use next/font where possible.

Headings should be expressive, confident and editorial.

Avoid making every heading extremely large. Establish a clear hierarchy between display titles, section headings, subtitles and body text.

## 3.4 Logo

Create a simple original Kiregha Corp wordmark.

Explore a geometric K monogram inspired by crystal structures, engineering geometry or a connected atomic lattice.

The logo must work:
- On dark backgrounds.
- On light backgrounds.
- In the website navbar.
- In the footer.
- As a favicon.
- As a social-media profile image.

Do not copy SevenX's logo.

# 4. PERIODIC ELEMENTS: OUR SERVICE ARCHITECTURE

The defining feature of Kiregha Corp is the transformation of services into periodic elements.

The services should not look like ordinary agency service cards.

Build an interactive periodic-element-inspired experience.

Each service element must display:

- Atomic number.
- Chemical symbol.
- Actual chemical element name.
- Service category.
- Service title.
- Short description.
- Detailed description.
- Capabilities.
- Deliverables.
- Technologies used.
- Relevant project examples.
- Call-to-action.

The following are the initial elements.

### Si — 14 — Silicon
Service: Web Platforms & SaaS Engineering.

Capabilities:
- Corporate websites.
- E-commerce platforms.
- SaaS applications.
- Enterprise portals.
- Customer dashboards.
- Multi-tenant applications.
- Progressive Web Apps.

### Fe — 26 — Iron
Service: Backend & Systems Engineering.

Capabilities:
- REST APIs.
- GraphQL APIs.
- Backend architecture.
- Database design.
- Business process automation.
- System integrations.
- Distributed systems.

### Cu — 29 — Copper
Service: Product Design & User Experience.

Capabilities:
- UI/UX design.
- Product research.
- Wireframing.
- Interactive prototypes.
- Design systems.
- Responsive interfaces.
- Frontend engineering.

### Au — 79 — Gold
Service: Artificial Intelligence & Automation.

Capabilities:
- AI integrations.
- Intelligent workflows.
- Business automation.
- AI-powered assistants.
- Process optimization.
- AI application development.

### Co — 27 — Cobalt
Service: Cloud & DevOps Engineering.

Capabilities:
- Cloud infrastructure.
- CI/CD pipelines.
- Deployment automation.
- Containerization.
- Infrastructure monitoring.
- Application scaling.
- Cloud architecture.

### Ag — 47 — Silver
Service: Data Engineering & Integrations.

Capabilities:
- Data pipelines.
- Analytics dashboards.
- Data visualization.
- Third-party integrations.
- Reporting systems.
- Data management.

### Ti — 22 — Titanium
Service: Security & Quality Engineering.

Capabilities:
- Application security.
- Quality assurance.
- Automated testing.
- Performance optimization.
- Security assessments.
- Reliability engineering.

### Li — 3 — Lithium
Service: Mobile & Cross-Platform Applications.

Capabilities:
- Mobile applications.
- Cross-platform development.
- API-connected mobile platforms.
- Offline-first experiences.
- Mobile application architecture.

The atomic numbers and chemical symbols must remain scientifically accurate.

Treat the chemistry as a brand metaphor, not as a claim about the actual chemical properties of software.

### Periodic table interactions

Create an original responsive grid.

On desktop:
- Display the elements in an attractive periodic-table-inspired composition.
- Use different visual accents for different categories.
- Include atomic numbers, symbols and short labels.
- Add sophisticated hover and focus states.

On mobile:
- Transform the layout into a responsive grid or vertical collection.
- Maintain the periodic-table identity.
- Never create horizontal overflow.

On selection:
- Open the respective element detail page.
- Show the full description, capabilities, technologies and deliverables.
- Include a contextual project-enquiry CTA.

All element records must be editable through the admin dashboard.

The administrator must be able to create new elements without changing application source code.

# 5. WEBSITE INFORMATION ARCHITECTURE

Create the following public pages.

## 5.1 Homepage — /

The homepage must be the strongest page of the website.

Required sections:

1. Navigation bar.
2. Hero section.
3. Hero visual or original interactive illustration.
4. Primary and secondary calls to action.
5. Animated brand statement or marquee.
6. Company positioning section.
7. Periodic elements preview.
8. Our engineering process.
9. Selected work.
10. Why Kiregha Corp.
11. Company mission.
12. Project enquiry section.
13. Footer.

Suggested hero copy:

Eyebrow:
ENGINEERING • DESIGN • INTELLIGENCE

Main headline:

"Ideas are raw material. We engineer what they become."

Supporting text:

"Kiregha Corp designs and engineers digital products, intelligent systems and scalable technology solutions that transform ambitious ideas into meaningful outcomes."

Primary CTA:
Explore Our Elements

Secondary CTA:
Start a Project

Do not hardcode this text. It must be stored in the CMS and editable through the admin dashboard.

## 5.2 Elements — /elements

This is the main service directory.

Include:
- Introductory section.
- Interactive periodic element grid.
- Category filtering.
- Search by element name or capability.
- Service category descriptions.
- CTA.

Each service should have its own dynamic route:

/elements/[slug]

Example:

/elements/silicon
/elements/copper
/elements/gold

Provide a contextual project enquiry button on every detail page.

## 5.3 Process — /process

Create a unique four-stage engineering methodology.

Use these stages:

01 — Discover & Understand

Understand the client's business, requirements, challenges and goals.

02 — Architect & Design

Plan architecture, data models, user journeys, interfaces and technical direction.

03 — Engineer & Validate

Build, test, optimize and deploy reliable software.

04 — Evolve & Scale

Maintain, improve, monitor and extend the product.

Visually represent these stages using an original process diagram with sophisticated motion.

Each stage must have editable descriptions, deliverables, icons and ordering.

Do not reproduce SevenX's exact copy or design.

## 5.4 Work — /work

Build a proper case-study portfolio.

Features:
- Featured project.
- Project grid.
- Industry categories.
- Project filters.
- Technology tags.
- Project summaries.
- Project thumbnails.
- Project details.
- Results and outcomes where verified.
- External project URLs where applicable.

Dynamic detail route:

/work/[slug]

A project record should include:

- Name.
- Slug.
- Client.
- Industry.
- Description.
- Challenge.
- Solution.
- Implementation.
- Technologies.
- Project images.
- Outcomes.
- Project status.
- Featured status.
- Publication status.
- SEO metadata.

Never invent client testimonials, performance statistics, revenue figures or project outcomes.

Only publish projects and client information approved by the administrator.

The following may be considered as initial draft portfolio entries if their content is available and approved:

- USCOR Marketplace 2.0.
- KAMEGA Shop.
- Lachs Golden ERP.
- URUTI Hub.

Keep these records unpublished until their descriptions, client permissions and presentation are reviewed.

## 5.5 About / Story — /about

Create an editorial storytelling page.

Sections:
- Who we are.
- Why Kiregha Corp exists.
- Our mission.
- Our vision.
- Our values.
- Our relationship with African innovation.
- Our commitment to technology opportunities for young people.
- Founder or company story.
- Team members when available.
- CTA.

The DRC and East African context should be visible in the company's story without making the entire brand geographically restrictive.

Do not invent a founding year, employee count, customer count or international footprint.

All content must be editable.

## 5.6 Contact — /contact

Build a proper project enquiry experience.

Fields:
- Full name.
- Email address.
- Company name.
- Phone number (optional).
- Project type.
- Interested element/service.
- Estimated budget (optional).
- Project description.
- Preferred communication method.

Project types:
- New Product Development.
- SaaS Development.
- Web Development.
- Mobile Application.
- UI/UX Design.
- AI & Automation.
- Backend Systems.
- Cloud & DevOps.
- Consultation.
- Other.

Requirements:
- Client-side and server-side validation.
- Zod validation.
- Spam protection.
- Submission status feedback.
- Store every valid enquiry in PostgreSQL.
- Notify the administrator by email when an email provider is configured.
- Display enquiries in the admin dashboard.
- Allow status management.
- Never expose submitted enquiries publicly.

## 5.7 Legal pages

Create:
- /privacy
- /terms

Use editable initial content and ensure legal text is reviewed before production publication.

Do not claim legal compliance that has not been verified.

# 6. FULL CONTENT MANAGEMENT SYSTEM

THIS IS A CRITICAL REQUIREMENT.

I must be able to control what is displayed across every public page without editing source code.

Do not build a visually impressive website with hardcoded content.

Build a private and secure content-management dashboard.

Admin route:

/admin

The dashboard must provide:

### Dashboard overview
- Total published projects.
- Total service elements.
- Total enquiries.
- New enquiries.
- Draft pages.
- Recently updated content.

### Page management
- List all public pages.
- Create pages.
- Edit page content.
- Edit page title.
- Edit descriptions.
- Edit hero content.
- Manage sections.
- Enable or disable sections.
- Reorder sections.
- Save drafts.
- Publish and unpublish.
- Preview before publishing.
- Edit SEO metadata.

### Element management
- Create service elements.
- Edit atomic numbers and symbols.
- Edit element names.
- Edit service descriptions.
- Edit capabilities.
- Manage technologies.
- Upload images.
- Set element visibility.
- Reorder elements.
- Feature or unfeature elements.

### Project management
- Create projects.
- Edit projects.
- Upload multiple images.
- Manage project tags.
- Set featured projects.
- Change publication status.
- Add case-study content.
- Manage project URLs.

### Navigation management
- Create navigation links.
- Edit labels.
- Set URL paths.
- Reorder links.
- Enable and disable navigation items.
- Manage CTA links.

### Global settings
- Company name.
- Logo.
- Favicon.
- Contact email.
- Contact phone.
- Social links.
- Business location.
- Footer description.
- Copyright text.
- Global SEO defaults.
- Default Open Graph image.
- Brand settings.

### Media management
- Upload images.
- Browse existing images.
- Preview images.
- Edit image alternative text.
- Replace images.
- Delete unused images.
- Store media URLs.

Use Vercel Blob or an existing compatible cloud storage provider for uploaded media.

### Team management
- Add team members.
- Edit biographies.
- Manage job titles.
- Upload profile photos.
- Manage social profiles.
- Publish or hide members.

### Testimonial management
- Add testimonials.
- Edit testimonials.
- Manage attribution.
- Control publication status.

Do not show fabricated testimonials.

### Contact management
- View all enquiries.
- Search enquiries.
- Filter by type and status.
- Mark as new, contacted, in progress or closed.
- Add internal notes.
- Export enquiries as CSV.

### SEO management
- SEO title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Indexing controls.

### Page builder architecture

Use a structured content model.

Recommended entities:

- SiteSettings.
- Page.
- PageSection.
- NavigationItem.
- ElementService.
- Project.
- ProjectTag.
- ProcessStep.
- TeamMember.
- Testimonial.
- FAQ.
- ContactSubmission.
- MediaAsset.
- AdminUser.
- AuditLog.

PageSection should support structured section types such as:

- Hero.
- RichText.
- Stats.
- Marquee.
- ElementGrid.
- Process.
- ProjectGrid.
- FeatureGrid.
- TeamGrid.
- Testimonials.
- CTA.
- FAQ.
- Contact.

Use validated structured JSON content for flexible sections where appropriate.

Implement corresponding Zod schemas for each supported section type.

The admin should edit content using forms and structured fields, not raw JSON.

Build reusable section components so the public website can render content according to its stored section type.

The CMS must be the single source of truth for public content.

If content is unpublished, it must never appear on the public website.

If a section is disabled, it must not render.

If a page is unpublished, the public route must return an appropriate not-found response.

Never use static demo copy as a silent fallback when database records are missing.

# 7. DATABASE AND BACKEND

Use PostgreSQL.

Use Prisma ORM unless the repository already has a suitable ORM that should be preserved.

Create a normalized schema with appropriate:
- Primary keys.
- Foreign keys.
- Unique constraints.
- Indexes.
- Relationships.
- Enums.
- Created and updated timestamps.
- Publication states.

Use migrations.

Build a reusable server-side data-access layer.

Separate:
- Database access.
- Business logic.
- Authentication.
- Authorization.
- Validation.
- Server Actions.
- Route Handlers.

Database access must never be imported into client components.

Use server-only modules where appropriate.

Use transactions when multiple related database changes must succeed together.

Never expose database credentials or administrative data to the browser.

# 8. AUTHENTICATION AND SECURITY

The admin dashboard is private.

Use Auth.js or an existing properly maintained authentication library compatible with the installed Next.js version.

Preferred approach:
- Google or GitHub OAuth.
- Restricted administrator email allowlist.
- Invite-only administrator access.
- Database-backed administrator roles.
- Secure session management.

Do not introduce public administrator registration.

Create at least these roles:

OWNER:
- Full system access.
- Manage administrators.
- Manage global configuration.
- Manage all content.
- Manage enquiries.

EDITOR:
- Manage website pages.
- Manage elements.
- Manage projects.
- Manage team and content.
- View enquiries if permitted.

Implement centralized authorization helpers such as:
- requireAuthenticatedUser()
- requireAdmin()
- requireOwner()
- requirePermission()

These checks must execute on the server.

Protect every sensitive Server Action and Route Handler independently.

Do not rely only on:
- Hidden navigation items.
- Client-side role checks.
- Middleware or Proxy redirects.
- Disabled buttons.

Treat every server-side mutation as a potentially public endpoint until it has independently verified the user's session and permissions.

Security requirements:

1. Hash passwords properly if any password-based authentication is implemented.
2. Prefer established authentication-library functionality.
3. Use secure, HTTP-only session cookies.
4. Use HTTPS in production.
5. Validate all user input using Zod.
6. Restrict upload MIME types and file sizes.
7. Prevent unauthorized file uploads.
8. Protect against CSRF where applicable.
9. Implement rate limiting for public forms and sensitive endpoints.
10. Protect against spam and automated submissions.
11. Escape or sanitize rendered rich-text content.
12. Never use unsafe HTML rendering for untrusted content.
13. Implement secure HTTP response headers.
14. Keep database and storage credentials server-side.
15. Record important administrator actions in an audit log.
16. Protect preview routes.
17. Apply deny-by-default access control.

Admin pages must use noindex metadata and must not leak drafts through metadata, APIs, page source or cached responses.

Keep private admin data out of publicly cached responses.

Use environment variables:

DATABASE_URL
AUTH_SECRET
AUTH_GITHUB_ID (if GitHub OAuth is configured)
AUTH_GITHUB_SECRET (if GitHub OAuth is configured)
ADMIN_EMAILS
BLOB_READ_WRITE_TOKEN
RESEND_API_KEY (optional)
TURNSTILE_SECRET_KEY (optional)
NEXT_PUBLIC_TURNSTILE_SITE_KEY (optional)

Do not hardcode real credentials.

Create a complete .env.example with placeholder values.

Do not use NEXT_PUBLIC_ for private secrets.

# 9. NEXT.JS ARCHITECTURE

Use Next.js App Router.

Prefer React Server Components for public pages and data retrieval.

Use Client Components only when actual interactivity requires them.

Use Server Actions for suitable internal mutations.

Use Route Handlers for appropriate HTTP integrations and endpoints.

Suggested project structure, adapting to the existing repository:

src/
  app/
    (public)/
      page.tsx
      elements/
        page.tsx
        [slug]/
          page.tsx
      process/
        page.tsx
      work/
        page.tsx
        [slug]/
          page.tsx
      about/
        page.tsx
      contact/
        page.tsx
      privacy/
        page.tsx
      terms/
        page.tsx
    (admin)/
      admin/
        page.tsx
        login/
          page.tsx
        pages/
        elements/
        projects/
        navigation/
        media/
        team/
        testimonials/
        enquiries/
        settings/
        users/
    api/
      auth/
      contact/
  components/
    layout/
    navigation/
    home/
    elements/
    process/
    portfolio/
    contact/
    admin/
    ui/
  lib/
    auth/
    db/
    validations/
    permissions/
    storage/
    seo/
    utils/
  server/
    actions/
    services/
    repositories/
  styles/
    globals.css

prisma/
  schema.prisma
  migrations/

Adapt the Prisma structure to its installed major version.

Use meaningful component boundaries and clear server/client separation.

Keep components reusable.

Do not put all business logic inside page.tsx files.

# 10. ANIMATION AND INTERACTION SYSTEM

Use Motion for React.

Create a coherent animation language.

Required animations:

- Navigation transition.
- Mobile menu transition.
- Hero text entrance.
- Hero visual movement.
- Scroll-triggered section reveals.
- Element card hover effects.
- Element detail transitions.
- Marquee animation.
- Process progression.
- Portfolio image transitions.
- Button interaction feedback.
- Page transitions where appropriate.

Use spring-based movement when it feels natural.

Use subtle parallax only where it improves the visual narrative.

Respect prefers-reduced-motion.

Avoid:
- Excessive bouncing.
- Constant unnecessary movement.
- Large animation delays.
- Scroll hijacking.
- Animations that block navigation.
- Effects that cause layout shifts.

Prioritize smooth performance.

Prefer transforms and opacity over expensive layout animations.

On mobile, simplify animations where necessary.

# 11. RESPONSIVE DESIGN

The entire website must be fully responsive.

Test:
- 360px mobile.
- 390px mobile.
- 430px mobile.
- 768px tablet.
- 1024px laptop.
- 1280px desktop.
- 1440px desktop.
- 1920px large display.

Ensure:
- No horizontal overflow.
- Navigation works on touch devices.
- Typography scales correctly.
- Images have appropriate cropping.
- Grids adapt intelligently.
- Element cards remain readable.
- Buttons are accessible.
- Admin dashboard is usable on smaller screens.

Do not merely shrink the desktop interface for mobile. Design responsive compositions.

# 12. DESIGN SYSTEM AND COMPONENT QUALITY

Use shadcn/ui as a component foundation.

Build custom components for Kiregha Corp where the default components are too generic.

Implement:
- Button variants.
- Navigation.
- Dropdown menu.
- Mobile drawer.
- Cards.
- Element cards.
- Section headers.
- Dialogs.
- Forms.
- Tables.
- Badges.
- Tabs.
- Toast notifications.
- Admin sidebar.
- Dashboard widgets.
- Empty states.
- Loading skeletons.
- Error states.

Use Lucide icons consistently.

Use the Tailwind CSS v4 configuration approach appropriate to the installed version.

Keep design tokens centralized in CSS variables.

Avoid duplicated component styles.

Use TypeScript strict mode.

Do not use TypeScript any unless absolutely unavoidable and documented.

# 13. CONTENT, SEO AND PERFORMANCE

Implement proper metadata for every public route.

Include:
- Dynamic page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Twitter/X metadata.
- Dynamic Open Graph images where practical.
- Sitemap.
- robots.txt.
- Favicon.
- Organization structured data.
- ProfessionalService structured data where appropriate.

Only published content should be included in search engine indexing.

Use optimized images and Next.js Image.

Set appropriate dimensions and image sizes.

Lazy-load non-critical images.

Avoid unnecessary client-side JavaScript.

Use appropriate caching and revalidation for public content.

After editing or publishing content, invalidate the relevant cached page or content tag using the APIs supported by the installed Next.js version.

Admin routes and previews must not be publicly cached.

Target excellent Core Web Vitals.

# 14. ADMIN USER EXPERIENCE

The admin dashboard must look like a professional content-management product.

Use the same brand identity, but prioritize usability over decorative animations.

Include:
- Sidebar navigation.
- Header with account information.
- Breadcrumbs.
- Search and filters.
- Data tables.
- Create and edit forms.
- Confirmation dialogs.
- Loading indicators.
- Toast messages.
- Empty states.
- Error handling.

Provide a clear distinction between:
- Draft.
- Published.
- Unpublished.
- Archived.

Implement a preview experience allowing the owner to inspect unpublished content before publishing.

Changes should not go live until the administrator explicitly publishes them.

Make page section ordering manageable through the interface.

# 15. DEPLOYMENT TO VERCEL

Prepare the project for Vercel.

Requirements:

1. Ensure production build works.
2. Configure environment variables.
3. Prepare PostgreSQL integration using an appropriate managed provider such as Neon or Supabase.
4. Configure Vercel Blob if media uploads are implemented.
5. Prepare database migrations.
6. Provide a secure initial administrator setup procedure.
7. Configure preview and production environments.
8. Document deployment steps.
9. Document database backup recommendations.
10. Provide instructions for applying migrations safely.

Do not put production database credentials in GitHub.

Do not automatically run destructive database migrations.

Do not run production database migrations as an uncontrolled side effect of every deployment build.

Follow the current official Prisma deployment guide for the installed ORM version.

Create a README containing:
- Local setup.
- Installation commands.
- Environment variables.
- Database setup.
- Migration commands.
- Seed commands.
- Admin access setup.
- Development commands.
- Production build.
- Vercel deployment.

# 16. TESTING AND QUALITY ASSURANCE

Implement meaningful automated tests.

Test:
- Public page rendering.
- Dynamic element pages.
- Dynamic project pages.
- Contact form validation.
- Contact form submission.
- Admin authentication.
- Authorization boundaries.
- Unauthorized API access.
- Draft visibility.
- Publishing and unpublishing.
- Admin content CRUD.
- Media upload restrictions.
- Navigation management.

Use Vitest for appropriate unit tests.

Use Playwright for critical end-to-end flows.

Run:
- TypeScript checks.
- ESLint.
- Unit tests.
- End-to-end tests where configured.
- Production build.

Fix all errors before declaring the implementation complete.

Do not ignore build errors, remove failing tests or disable strict TypeScript checks to make the project appear successful.

# 17. IMPLEMENTATION PHASES

Execute the project in the following order.

PHASE 1 — Repository inspection and architecture.

PHASE 2 — Brand identity, design tokens and global layout.

PHASE 3 — Responsive public navigation and homepage.

PHASE 4 — Periodic elements and dynamic service pages.

PHASE 5 — Engineering process, work portfolio and storytelling pages.

PHASE 6 — Contact form and enquiry storage.

PHASE 7 — PostgreSQL schema and content-management infrastructure.

PHASE 8 — Authentication, authorization and admin dashboard.

PHASE 9 — Media management and global website settings.

PHASE 10 — Dynamic content integration across every public page.

PHASE 11 — SEO, security, animations and performance optimization.

PHASE 12 — Testing and Vercel deployment preparation.

Each phase must produce working, integrated functionality.

Do not create decorative admin pages with non-functional buttons.

Do not leave important functions implemented as placeholders.

Do not report that a feature is complete unless its actual functionality exists.

# 18. ACCEPTANCE CRITERIA

The project is considered complete only when all of the following are satisfied:

[ ] The public website has a distinctive Kiregha Corp identity.

[ ] Its design quality is comparable in sophistication to the reference.

[ ] The DRC and mineral-inspired visual identity is coherent.

[ ] The periodic elements system is interactive and functional.

[ ] Element detail pages are generated dynamically.

[ ] Project case-study pages are generated dynamically.

[ ] All primary public pages render from CMS-managed content.

[ ] The owner can edit homepage content without source-code changes.

[ ] The owner can create, edit, publish and unpublish pages.

[ ] The owner can manage all service elements.

[ ] The owner can manage all projects.

[ ] The owner can manage navigation and footer content.

[ ] The owner can change global website settings.

[ ] Media uploads work with configured cloud storage.

[ ] Contact enquiries are saved in PostgreSQL.

[ ] Administrator authentication works.

[ ] Unauthorized users cannot access admin resources.

[ ] Every privileged Server Action and Route Handler verifies permissions.

[ ] Published content is correctly revalidated.

[ ] Draft content remains private.

[ ] The website is responsive.

[ ] Animations respect reduced-motion preferences.

[ ] SEO metadata is dynamic and correct.

[ ] The project builds successfully.

[ ] Deployment instructions are complete.

# 19. FINAL INSTRUCTIONS

Think like a senior product engineer, not a template generator.

Prioritize originality, architectural quality, maintainability, security and user experience.

The design should have a recognizable visual signature.

The frontend and backend must work together as one application.

The CMS must provide genuine control over the entire public website.

The periodic elements should become a meaningful part of the Kiregha Corp brand rather than a decorative gimmick.

Do not artificially inflate project metrics or company achievements.

Use real content, clearly marked drafts or owner-editable placeholders.

Do not compromise security to simplify implementation.

Work directly in the existing VS Code workspace.

Begin by inspecting the repository, then execute the implementation phases. Keep the project runnable throughout development.

At completion, provide:

1. A summary of what was implemented.
2. A list of files and architectural changes.
3. Required environment variables.
4. Database migration and seed instructions.
5. Initial administrator setup instructions.
6. Test and build results.
7. Exact steps for deploying to Vercel.
8. Any features that could not be completed and the reason.

The final deliverable must be a functioning, maintainable Kiregha Corp website and secure CMS, not just a visual prototype.

**PROJECT IDENTITY: KIREGHA CORP — ELEMENTS OF PROGRESS.**