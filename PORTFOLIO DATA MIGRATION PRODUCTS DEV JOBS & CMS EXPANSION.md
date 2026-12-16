# KIREGHA CORP — PHASE 3
## PORTFOLIO DATA MIGRATION, PRODUCTS, DEV JOBS & CMS EXPANSION

You are continuing the existing Kiregha Corp project.

This is an extension of the completed website, not a rebuild.

Your responsibility is to act as a Senior Full-Stack Engineer, Database Architect and CMS Engineer.

Existing project:
- Next.js App Router.
- TypeScript.
- Tailwind CSS v4.
- Prisma ORM.
- PostgreSQL.
- Auth.js / GitHub authentication.
- Vercel deployment.

Inspect the actual installed dependencies and project conventions before making changes.

## 1. AUTHORITATIVE SOURCE FILES

Use these files as your starting point:

1. `prisma/schema.prisma` — current database structure.
2. `prisma/seed.mjs` — current initialization and seed script.
3. `portfolio.ts` — authoritative portfolio information.

The portfolio file contains ten project entries.

Use its project descriptions, dates, responsibilities, links, current status, technologies and confirmed implementation details.

Do not invent missing project information.

Do not treat personal education, certifications, experience or skills as company products, employees or testimonials.

If the portfolio file is not accessible in the workspace, stop and request that it be added rather than inventing project records.

# 2. EXTEND THE PROJECT DATABASE MODEL

The existing Project model must be extended to preserve the actual portfolio information.

Inspect the current model before editing it.

Keep existing fields and relationships wherever possible.

The existing `status` field is a `PublishStatus` enum. It must remain a publication-control field.

Do not overload it with project lifecycle information.

Introduce a separate lifecycle enum:

- LIVE
- DELIVERED
- IN_DEVELOPMENT
- ACADEMIC_PROTOTYPE
- ARCHIVED_PROJECT
- CONCEPT

Introduce a project engagement classification:

- CLIENT_PROJECT
- COLLABORATIVE_PROJECT
- INDEPENDENT_PROJECT
- ACADEMIC_PROJECT
- ARCHIVED_PROJECT

Extend Project with suitable fields:

- period
- role
- lifecycleStatus
- engagementType
- context
- constraints: String[]
- responsibilities: String[]
- architecture
- decisions: Json
- implementationSteps: String[]
- completedWork: String[]
- remainingWork: String[]
- lessons: String[]
- highlights: String[]
- githubUrl
- coverImageUrl
- gallery: String[]

Preserve existing fields:

- name
- slug
- client
- industry
- summary
- challenge
- solution
- implementation
- technologies
- images
- outcomes
- projectUrl
- status
- featured
- position
- tags
- seoTitle
- seoDescription
- ogImage
- noIndex

Do not unnecessarily duplicate existing fields.

Map the `portfolio.ts` fields carefully:

| Portfolio field | Project database field |
|---|---|
| title | name |
| period | period |
| role | role |
| status | lifecycleStatus |
| category | industry |
| summary | summary |
| problem | challenge |
| context | context |
| responsibilities | responsibilities |
| architecture | architecture |
| decisions | decisions |
| implementation | implementationSteps |
| complete | completedWork |
| remaining | remainingWork |
| lessons | lessons |
| stack | technologies |
| highlights | highlights |
| imageUrl | coverImageUrl |
| gallery | gallery |
| githubUrl | githubUrl |
| liveUrl | projectUrl |
| featured | featured |

The existing `implementation` string field must not be discarded. Preserve it for compatibility or map structured implementation steps into it where useful.

Preserve image references and project gallery information.

Check whether the corresponding files actually exist in the public assets directory before inserting image paths. Do not create broken image references.

## 3. SEED THE COMPLETE PORTFOLIO

Read the `projects` array in portfolio.ts.

Seed all ten projects.

The required slugs are:

1. uscor-marketplace-2
2. lachs-golden-erp
3. kamega-shop
4. beauty-nails
5. k-corp-elearning
6. galacticket
7. empower-your-mind
8. travel-management
9. airbnb-clone
10. smart-home-energy-system

Preserve the periods and roles exactly as documented.

Preserve the distinction between:

- Live.
- Delivered.
- In development.
- Academic prototype.
- Archived project.
- Concept.

Where the source says a project is live but still receiving development, retain both facts.

### Project attribution

Be careful about ownership and engagement.

The portfolio is a record of engineering experience, not proof that every project was commissioned by Kiregha Corp.

Use the following attribution rules:

- Lachs Golden ERP: client project.
- KAMEGA Shop: client project.
- Beauty Nails: client and academic project.
- USCOR Marketplace 2.0: collaborative development associated with the URUTI Hub engagement.
- K-Corp E-Learning: independently developed project.
- GalacTicket: academic project.
- Travel Management System: academic project.
- Airbnb Clone: academic project.
- Empower Your Mind: archived project.
- Smart Home Energy System: archived project.

Do not invent a client for projects where one is not documented.

Do not create a standalone URUTI Hub project from the existing generic seed placeholder. URUTI Hub belongs in the USCOR engagement context.

If an old URUTI Hub placeholder exists, archive the unchanged seed-created placeholder rather than deleting potentially edited records.

### Publication and visibility

For this owner-approved portfolio seed, make the ten supplied entries available to the public portfolio, with their accurate lifecycle labels and featured settings.

Use:

`status: PUBLISHED`

for public publication.

Use `lifecycleStatus` for the actual project state.

Featured settings must follow the `featured` values in portfolio.ts.

Preserve the original project ordering.

### Tags

Create meaningful project tags using ProjectTag.

Examples:

USCOR:
- Commerce
- Marketplace
- Business Operations
- Point of Sale
- Offline Workflows

Lachs Golden ERP:
- ERP
- Business Management
- Reporting

KAMEGA:
- Retail
- E-commerce
- Point of Sale

Beauty Nails:
- Salon Management
- Appointments
- Business Operations

K-Corp E-Learning:
- Education
- E-learning
- Subscriptions

The other projects should receive appropriate tags based on their documented scope.

Use `connectOrCreate` or another safe approach to avoid duplicate ProjectTag records.

Do not invent numerical business outcomes.

If there are no verified performance or financial results, leave `outcomes` empty.

Do not convert a list of completed software features into invented business impact statistics.

# 4. PUBLIC PORTFOLIO CONTENT MUST USE SIMPLE ENGLISH

The website is for business owners, companies, entrepreneurs and potential collaborators.

Not every visitor understands programming terminology.

The public summaries, challenges and solutions should explain the actual business problem and what the application helps people do.

For example:

Technical description:

"Implemented a multi-tenant GraphQL commerce architecture with role-based access control."

Public-facing description:

"Built a platform that allows different businesses and stores to manage their products, customers, orders and sales with access based on each person's responsibilities."

Keep the technical details available in a clearly separated section:

"Behind the build" or "Technology used".

Use:

- Main description: simple language.
- Problem: the business difficulty.
- Solution: what the software helps people do.
- My contribution: what was personally implemented.
- Project status: honest current state.
- Technology used: optional technical details.
- Live project and repository links: where available.

Do not remove technical accuracy to achieve simpler language.

Do not fabricate:
- Revenue improvements.
- User counts.
- Customer testimonials.
- Delivery dates.
- Client endorsements.
- Performance improvements.
- Business results.

The website must remain honest and credible.

# 5. INTRODUCE PRODUCTS

Add a new Product model to Prisma.

Products are different from portfolio projects.

A project explains work that has been done.

A product is something that Kiregha Corp or an identified partner offers, develops or makes available.

Introduce:

enum ProductSource {
  KIREGHA
  SPONSOR_COLLAB
}

Create a Product model with the following information:

Identity:
- id
- name
- slug
- source
- category

Public information:
- tagline
- summary
- description
- targetAudience
- features: String[]
- benefits: String[]
- technologies: String[]

Partner information:
- partnerName
- partnerWebsite
- relationshipLabel

Branding and media:
- logoUrl
- coverImageUrl
- gallery: String[]

Product destinations:
- productUrl
- demoUrl
- pricingLabel
- ctaLabel
- ctaUrl

Publication:
- status: PublishStatus
- visible
- featured
- position

SEO:
- seoTitle
- seoDescription
- ogImage
- noIndex

System:
- createdAt
- updatedAt

Use nullable fields where appropriate.

For `SPONSOR_COLLAB`, validate the provider or partner information before publication.

For `KIREGHA`, partner fields should not be mandatory.

Never present a third-party product as a product owned by Kiregha Corp.

Never claim an official partnership unless that relationship has been confirmed.

## 5.1 Product public routes

Create:

/products

/products/sponsors-collabs

/products/from-us

/products/[slug]

The Products landing page should introduce both categories.

The Sponsors & Collaborations page should display products where:

source = SPONSOR_COLLAB

The From Us page should display products where:

source = KIREGHA

The dynamic product page should show:

- Product name.
- Description.
- Logo and images.
- Features.
- Benefits.
- Intended audience.
- Provider or partner attribution where applicable.
- Product website or demo.
- Call to action.

Only published and visible products must appear publicly.

Add good empty states when no products have been published.

Do not populate the database with fictional partner products or fictional company products.

# 6. INTRODUCE DEV JOBS

Create a Job model.

Kiregha Corp must be able to publish genuine recruitment listings through its admin dashboard.

Introduce:

enum JobStatus {
  DRAFT
  OPEN
  CLOSED
  ARCHIVED
}

Job fields:

Identity:
- id
- title
- slug
- department
- positionLevel

Employment information:
- employmentType
- workplaceType
- location
- experienceLevel
- positionsAvailable

Public description:
- summary
- description
- responsibilities: String[]
- requirements: String[]
- preferredQualifications: String[]
- skills: String[]
- benefits: String[]

Compensation:
- salaryRange (optional)

Application:
- applicationDeadline
- applicationEmail
- applicationUrl
- applicationInstructions

Management:
- status: JobStatus
- featured
- position
- createdAt
- updatedAt

SEO:
- seoTitle
- seoDescription

Use nullable values for optional information.

### Job validation

A job cannot be published as OPEN unless it has:

- A title.
- A slug.
- A department or clear team category.
- A readable summary.
- A complete description.
- Responsibilities.
- Requirements.
- An application method.

The application method must contain either an application URL or an application email.

The application deadline must be validated.

A job whose deadline has passed must not continue appearing as an open opportunity.

Do not build a candidate CV-storage or recruitment application system in this phase. The first version needs job listing management and clear external application instructions.

### Job public routes

Create:

/dev-jobs

/dev-jobs/[slug]

The listing page should show:

- Job title.
- Department.
- Location.
- Employment type.
- Workplace arrangement.
- Experience level.
- Application deadline.
- Short description.

The job detail page should show:

- Full description.
- Responsibilities.
- Required qualifications.
- Preferred qualifications.
- Skills.
- Benefits when available.
- Salary information when supplied.
- Deadline.
- Application instructions.
- Apply button.

Only OPEN jobs should appear in the open opportunities listing.

CLOSED jobs may remain accessible with a clear closed status if that is part of the current application experience.

Never create fake job listings to fill the page.

When there are no vacancies, use a designed empty state:

"No open positions at the moment. Please check back later for future opportunities."

# 7. EXTEND NAVIGATION TO SUPPORT SUBLINKS

The current NavigationItem model is flat.

Extend it with a self-referencing parent-child relationship.

Suggested Prisma structure:

- parentId: String?
- parent: NavigationItem? through a named self-relation.
- children: NavigationItem[] through the same relation.
- openInNewTab: Boolean @default(false)

Add an appropriate index on parentId and position.

Preserve existing navigation records.

Implement nested navigation management in the admin dashboard.

The new public navigation should include:

PRODUCTS
  - From Sponsors & Collaborations
  - From Us

DEV JOBS

The Products parent must link to `/products`.

Its child links must point to their correct public listing pages.

Dev Jobs must link to `/dev-jobs`.

Keep existing navigation entries and the main CTA.

The parent-child structure must support more dropdown menus in the future.

## 7.1 Navigation behaviour

- Hover opens the Products dropdown on desktop.
- Keyboard focus can open it.
- Escape closes the dropdown.
- Touch devices use click-to-expand.
- The active page is indicated.
- Published and enabled navigation items only are visible.
- Avoid hover-only functionality.
- Ensure proper ARIA semantics.

# 8. ADMIN DASHBOARD EXTENSION

Extend the existing admin dashboard without replacing its architecture.

Add two sidebar modules:

PRODUCTS
- Product listing.
- Create product.
- Edit product.
- Product source classification.
- Product media.
- Publication controls.

DEV JOBS
- Job listing.
- Create vacancy.
- Edit vacancy.
- Job status.
- Application details.
- Deadline management.

Required routes, following the project's existing admin routing convention:

/admin/products
/admin/products/new
/admin/products/[id]/edit

/admin/jobs
/admin/jobs/new
/admin/jobs/[id]/edit

### Product administration

Support:
- Create.
- Read.
- Update.
- Delete with confirmation.
- Search.
- Filters.
- Sorting.
- Publication.
- Unpublishing.
- Featured state.
- Reordering.
- Media uploads.
- Source selection.

A product must be clearly identified as either Kiregha-owned or externally supplied through a sponsor or collaboration.

### Job administration

Support:
- Create.
- Read.
- Update.
- Delete with confirmation.
- Search.
- Department filtering.
- Status filtering.
- Publication.
- Closing a vacancy.
- Archiving.
- Deadline management.
- Reopening when appropriate.

Every form must use Zod validation.

Use the application's existing form architecture.

Do not produce fake CRUD interactions.

All changes must persist in PostgreSQL.

## 8.1 Content permissions

Use the existing OWNER and EDITOR permission architecture.

Do not allow unauthenticated users to manage products or jobs.

Each Server Action and Route Handler must independently verify administrator authentication and authorization.

Do not rely only on hidden sidebar links.

Keep draft products and draft jobs private.

# 9. UPDATE THE SEED SCRIPT

Modify the existing `prisma/seed.mjs`.

Preserve its PostgreSQL adapter setup:

PrismaClient
PrismaPg
DATABASE_URL

Do not break Prisma's current configuration.

Seed:
- Site settings.
- Elements.
- Process steps.
- Public pages.
- Homepage sections.
- Other page sections.
- Navigation.
- Full portfolio projects.
- Project tags.
- Products.
- Jobs.

### 9.1 Project seeding

Translate the authoritative ten-project array from portfolio.ts into a compatible JavaScript seed dataset.

Do not directly import a TypeScript file from a Node `.mjs` seed unless the repository has an explicitly configured and tested TypeScript runtime for it.

Either:
- Keep the converted project dataset inside seed.mjs, or
- Place it in a plain JavaScript `.mjs` seed-data module and import it.

Seed all ten projects with their complete supported information.

Existing generic draft placeholders must be upgraded carefully.

For the known old placeholders, use exact-match detection of their original draft summaries before replacing their contents.

Do not blindly overwrite records that have been manually edited.

For subsequent runs, do not reset administrator-edited portfolio content.

If a record already contains non-placeholder content, leave it untouched and report that it was skipped.

### 9.2 Product seeding

Create a products dataset and idempotent seed loop.

Initially:

`const products = [];`

No verified Kiregha-owned products or approved sponsored/collaboration listings have been supplied for this seed.

Keep the loop ready for future records.

### 9.3 Job seeding

Create a jobs dataset and idempotent seed loop.

Initially:

`const jobs = [];`

There are no confirmed current recruitment vacancies in the supplied information.

Do not invent openings.

Build a functional empty state and allow the OWNER to publish genuine vacancies from the dashboard.

### 9.4 New public pages

Add page records and initial sections for:

- products
- products/sponsors-collabs
- products/from-us
- dev-jobs

Use the application's established page and route conventions.

Add suitable initial PageSection records.

Required public section types may include:

- ProductGrid
- PartnerProductGrid
- CompanyProductGrid
- JobList

Inspect the existing section renderer and add support where required.

Do not create page records that cannot render.

### 9.5 Navigation seed

Seed the Products parent and its two children.

Seed Dev Jobs as a direct navigation entry.

Preserve the existing links.

Use position values that create an intentional navigation order.

Prevent duplicate navigation records.

The entire seed script must be safe to run repeatedly.

### 9.6 Language and public content

Review existing seeded public copy.

Keep language straightforward and understandable to business owners.

Avoid unnecessary technical phrases such as:

- Distributed architecture.
- Resilient systems.
- Observability.
- Multi-tenancy.
- Infrastructure orchestration.

Use ordinary language in visitor-facing descriptions.

Technical vocabulary may remain in optional technical details.

Recommended introductory copy:

Products:

"Explore useful digital products created by Kiregha Corp and solutions shared through our partners."

From Sponsors & Collaborations:

"Discover products and services offered by organizations we work with. Each listing clearly identifies its provider."

From Us:

"Explore digital products developed by Kiregha Corp, what they do and who they are designed to help."

Dev Jobs:

"Find opportunities to work with Kiregha Corp. Read about the role, what the work involves, the skills needed and how to apply."

Do not suggest that a company has vacancies when none are open.

Do not invent partners, sponsors, products or customers.

# 10. DATABASE MIGRATIONS

After updating schema.prisma:

1. Validate the schema.
2. Generate a migration using the existing Prisma setup.
3. Inspect the migration SQL.
4. Confirm existing Project records are preserved.
5. Confirm arrays have safe defaults.
6. Confirm foreign keys and indexes.
7. Regenerate Prisma Client.
8. Test seed execution.

Use a meaningful migration name, for example:

`add_products_jobs_and_expand_projects`

Do not use destructive database reset commands.

Do not casually use `prisma db push` against the existing deployed database.

Use the migration workflow already configured in the project.

Production deployments must apply reviewed migrations safely.

# 11. TESTING

Verify:

PROJECTS:
- All ten records exist.
- Slugs are unique.
- Periods and roles are correct.
- Lifecycle state is accurate.
- Featured settings are correct.
- GitHub and live links are correct.
- No fabricated outcomes.
- No duplicate tags.
- No broken image references.

PRODUCTS:
- Both source categories are supported.
- Products can be created and edited.
- Sponsored items require provider attribution.
- Draft products remain private.
- Public filtering works.

JOBS:
- Vacancies can be created and edited.
- OPEN and CLOSED status work.
- Deadline handling works.
- Only open vacancies appear in the active jobs listing.
- Application links work.
- Draft jobs remain private.

NAVIGATION:
- Products dropdown works.
- Both sublinks work.
- Dev Jobs opens correctly.
- Admin navigation editing supports parent-child records.
- Mobile navigation works.

CMS:
- Changes persist.
- Published records appear publicly.
- Draft records remain private.
- Unpublishing works.
- Existing modules remain functional.

SEED:
- Run the script once.
- Inspect all seeded records.
- Run it a second time.
- Confirm that duplicates are not created.
- Confirm that manually edited content is not overwritten.

Run:
- Prisma validation.
- TypeScript checks.
- ESLint.
- Relevant unit tests.
- Playwright tests where configured.
- Production build.

# 12. FINAL DELIVERY REPORT

At completion, provide:

1. Schema changes.
2. Migration name and instructions.
3. Number of projects successfully seeded.
4. Product model and routes.
5. Job model and routes.
6. Navigation changes.
7. Admin modules completed.
8. Public pages completed.
9. Seed idempotency test results.
10. Security and authorization results.
11. Build and test results.
12. Any outstanding work.

Do not claim completion for features that have only been visually implemented.

Keep all existing working functionality.

The finished result should provide a genuine business website with portfolio management, product publishing and recruitment capabilities.

**KIREGHA CORP — ELEMENTS OF PROGRESS.**