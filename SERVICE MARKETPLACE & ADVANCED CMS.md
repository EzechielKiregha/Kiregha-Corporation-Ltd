# KIREGHA CORP — PHASE 4
## PERSONAL PROFILES, GALLERY, SERVICE MARKETPLACE & ADVANCED CMS

### ROLE

You are acting as a Senior Software Architect, Database Architect, Full-Stack Engineer, CMS Engineer and Creative UI/UX Developer.

You are continuing the existing Kiregha Corp application.

You must preserve the work already completed in previous phases.

You are NOT starting a new application.

You are NOT replacing the existing design system.

Your task is to introduce four major capabilities:

1. Rich team-member profile pages.
2. A company and team gallery.
3. A service marketplace built around Kiregha Corp's periodic elements.
4. A scalable, relational content-management infrastructure.

All features must use the established Kiregha Corp identity.

---

# PART 1 — NON-NEGOTIABLE EXISTING PROJECT REQUIREMENTS

Before making changes, inspect:

- Entire repository.
- `prisma/schema.prisma`.
- Existing migrations.
- `prisma/seed.mjs`.
- Existing TeamMember implementation.
- Existing MediaAsset implementation.
- Existing Project and Product models.
- Existing ElementService model.
- Existing Job model.
- Existing NavigationItem implementation.
- Authentication and authorization.
- Existing CMS components.
- Existing public layout.
- Existing design tokens.
- Existing animations.
- Existing Vercel deployment configuration.

Previous phases requested Product and Job models. Check whether they were actually implemented.

Do not duplicate models.

Extend the existing implementation only where necessary.

Do not delete, rename or replace existing database records carelessly.

Preserve existing database relationships.

Create reviewed, incremental Prisma migrations.

Never run destructive database reset commands.

The application must remain deployable throughout development.

# PART 2 — PRESERVE THE KIREGHA CORP DESIGN IDENTITY

The design must remain consistent with the current Kiregha Corp application.

Brand:

KIREGHA CORP — ELEMENTS OF PROGRESS.

Preserve:
- Obsidian and graphite backgrounds.
- Electric blue and cobalt.
- DRC flag blue, yellow and red.
- Mineral gold.
- Copper.
- Warm ivory.
- Existing typography.
- Existing grid system.
- Existing logo.
- Existing animation language.
- Existing component conventions.

Do not introduce an unrelated design system.

Do not make the new profile pages look like generic résumé templates.

Do not make the Gallery look like a default image-storage application.

Do not make the Marketplace look like an ordinary e-commerce theme.

The overall experience should feel like a premium African software engineering company.

Use the existing reusable components, section animations, responsive layouts, pointer interactions and loading system where appropriate.

Reuse the atomic colours of each ElementService for marketplace service cards.

Use simple, internationally understandable English for public-facing content.

Technical details may be available in clearly separated supporting sections.

# PART 3 — MULTI-PAGE TEAM MEMBER PROFILES

This is a major addition.

Each published team member should have their own public profile.

Main routes:

`/about`

`/about/[memberSlug]`

`/about/[memberSlug]/bio`

`/about/[memberSlug]/portfolio`

`/about/[memberSlug]/contact`

The existing `/about` company story must remain functional.

Include an appropriate team section on the company About page.

Each published team member must have an individual profile accessible from the team section.

Do not create fake employee profiles.

Do not assume every team member is a founder.

Founder-specific sections should only appear for members explicitly designated as founders.

## 3.1 Main member profile — /about/[memberSlug]

Create a clean and sophisticated hero.

The hero should include:

- Professional photograph.
- Full name.
- Professional title.
- Short introduction.
- Location, if public.
- Availability, if configured.
- Main call to action.
- Links to Bio, Portfolio and Contact.
- Social or official channel indicators.

The portrait must have appropriate cropping.

Use original content and premium typography.

Do not overload the hero with large text that overlaps supporting information.

### Required profile sections

Implement the following CMS-controlled sections.

#### A. Founder's Note

A personal note from the founder.

Fields:
- Heading.
- Short introduction.
- Full note.
- Photograph or signature image, optional.
- Publication status.
- Position.
- Optional date.

This should feel personal and editorial, not like a company mission statement.

Only display it for an appropriately designated founder.

Other members may optionally have a personal note with a different label.

#### B. Products Involved In

Display products the member has contributed to, founded, maintained or collaborated on.

Use relational connections to the existing Product model.

For portfolio projects, use relationships to Project instead.

Each item should support:
- Product or project name.
- Image.
- Short description.
- Member's relationship to it.
- Public destination URL.
- Publication visibility.

Never describe an external partner product as owned by Kiregha Corp.

#### C. Expertise

Display the person's professional and technical capabilities.

Support categories such as:
- Software development.
- Business systems.
- Product design.
- Backend engineering.
- Cloud infrastructure.
- Data.
- Project leadership.

Each expertise item may contain:
- Name.
- Category.
- Description.
- Skill level, optional.
- Related services.
- Display order.
- Visibility.

Avoid invented skill ratings or experience durations.

#### D. Journey

Create an editorial timeline.

Each milestone should have:
- Date or year.
- Title.
- Description.
- Category.
- Related organization or project, optional.
- Supporting image, optional.
- Position.
- Publication state.

Provide a vertical timeline on mobile and an appropriately composed timeline on wider screens.

#### E. Values

Create a dedicated values section.

Each value has:
- Title.
- Description.
- Optional icon.
- Position.
- Visibility.

Do not force every person to have identical values.

Values must be individually editable through the CMS.

#### F. Official Channels

Present official and approved communication links.

Possible channel types:
- Email.
- GitHub.
- LinkedIn.
- Website.
- WhatsApp.
- Telegram.
- X.
- Other professional channels.

Each channel should have:
- Label.
- Type.
- Public URL or value.
- Preferred status.
- Display order.
- Visibility.

Do not expose private contact information unintentionally.

#### G. Go Further

This is a contextual navigation section.

Its purpose is to let visitors discover more about a person.

Suggested links:
- Read full biography.
- Explore portfolio.
- View professional contacts.
- Explore the person's projects.
- Browse their published gallery.
- View their CV, where available.
- Visit official channels.

All labels, URLs and visibility must be CMS-controlled.

Never show links that point to unpublished or unavailable pages.

# PART 4 — MEMBER BIOGRAPHY PAGE

Route:

`/about/[memberSlug]/bio`

Create a dedicated biography experience.

This page should expand the person's story rather than simply repeat their homepage profile.

Suggested sections:

1. Biography hero.
2. Full personal biography.
3. Background and professional direction.
4. Education.
5. Training and certifications.
6. Professional experience.
7. Personal philosophy.
8. Areas of interest.
9. Career timeline.
10. Further reading and related links.

All sections must be independently manageable through the CMS.

### Education management

Fields:
- Institution.
- Qualification.
- Period.
- Description.
- Completion status.
- Display order.
- Visibility.

### Certification management

Fields:
- Certification name.
- Issuing organization.
- Date.
- Description.
- Credential URL or media.
- Visibility.
- Position.

### Experience management

Fields:
- Organization.
- Role.
- Location.
- Work arrangement.
- Period.
- Description.
- Highlights.
- Related project.
- Technologies, optional.
- Publication status.
- Position.

Distinguish employment, internships, independent work and founder-led activities.

Do not confuse this professional experience with the company's Dev Jobs vacancy listings.

Never automatically mark an education qualification as completed if the source record does not confirm it.

# PART 5 — MEMBER PORTFOLIO PAGE

Route:

`/about/[memberSlug]/portfolio`

This is a dedicated professional portfolio, distinct from the company's main portfolio at `/work`.

It should represent the actual capabilities, work and professional contributions of the selected person.

### Required sections

#### A. Portfolio hero

- Name.
- Professional headline.
- Positioning statement.
- Portrait or supporting image.
- Main professional CTA.
- Contact and collaboration links.

#### B. Services

Show services the member is able or authorized to offer.

Connect appropriate services to ElementService and ServiceOffer.

Do not assume every employee offers every company service.

#### C. Books

Support two relationships:

READ — books the person has read.

AUTHORED — books written by the person.

Optional RECOMMENDED classification.

Each book:
- Title.
- Author.
- Cover.
- Description.
- Category.
- Publication year, optional.
- Purchase or reading URL, optional.
- Relationship type.
- Visibility.
- Position.

Do not invent book titles or claim that a member has authored books.

When no books are available, the entire section should be hidden or display an optional CMS-controlled empty state.

#### D. Professional positions and experience

Show selected roles and work history.

Use MemberExperience records.

Clearly distinguish:
- Employment.
- Internship.
- Founder roles.
- Collaborations.
- Independent projects.

#### E. Products involved in

Show relevant products through normalized Product relationships.

Each relationship should explain the person's involvement.

Examples:
- Founder.
- Developer.
- Technical contributor.
- Product lead.
- Collaborator.

Use only the relationship type confirmed by the owner.

#### F. Technical expertise

Show selected professional skills and expertise.

Support filtering or grouping where appropriate.

Keep the presentation accessible to both technical and non-technical visitors.

#### G. Milestones

Display selected career, education and engineering milestones.

Allow the CMS to control which milestones are displayed.

#### H. My Work

Use the existing Project model through a TeamMemberProject relationship.

For each connected project, show:
- Project title.
- Image.
- Summary.
- The member's personal contribution.
- Role.
- Project status.
- Related external URL.

Do not duplicate complete project records inside member profiles.

#### I. Collaboration CTA

End with a professional CTA.

Suggested message:

"Have an interesting project or an opportunity to collaborate? Let's explore what we can build together."

Allow contact through:
- Email.
- Official communication channels.
- Member contact form.

# PART 6 — MEMBER CONTACT PAGE

Route:

`/about/[memberSlug]/contact`

Create an independent contact page for each published member.

Sections:

1. Contact hero.
2. Personal introduction.
3. Current availability, if enabled.
4. Preferred communication channels.
5. Email.
6. WhatsApp, if configured.
7. Professional networks.
8. Location, if public.
9. Contact form.
10. Response or enquiry instructions, if supplied.
11. CTA.

The contact form must be linked to the correct TeamMember.

Store messages in a dedicated MemberContactMessage model or use an appropriately extended existing contact architecture.

Recommended fields:

- teamMemberId.
- sender name.
- sender email.
- phone, optional.
- subject.
- message.
- preferred communication method.
- status.
- internal notes.
- createdAt.
- updatedAt.

Implement server-side validation and spam protection.

Messages must remain private.

# PART 7 — SCALABLE RELATIONAL PROFILE DATABASE

The current TeamMember model is insufficient for this scope.

Extend it while keeping backward compatibility.

Preserve:
- name.
- role.
- biography.
- imageUrl.
- socials.
- position.
- published.

Add:
- unique slug.
- professional headline.
- short biography.
- hero title.
- hero subtitle.
- cover image.
- location.
- availability.
- founder flag.
- profile visibility.
- SEO fields.

Create the following relational models.

### TeamMemberPage

Represents a dedicated page belonging to a particular member.

Fields:
- teamMemberId.
- pageType.
- title.
- introduction.
- status.
- SEO metadata.
- publication settings.

Page types:

- PROFILE.
- BIO.
- PORTFOLIO.
- CONTACT.

Add a unique constraint for the member and page type.

### TeamMemberPageSection

Provides configurable section ordering for each member page.

Fields:
- pageId.
- sectionType.
- title.
- subtitle.
- content.
- enabled.
- position.
- settings.
- timestamps.

Use JSON only for flexible section settings and content configuration validated by appropriate Zod schemas.

Do not store all experiences, books, projects, skills, milestones and products in one JSON array.

Those must remain relational records.

### MemberExpertise

Connect TeamMember to reusable Expertise records.

### MemberProject

Connect TeamMember to existing Project records.

Include:
- memberId.
- projectId.
- contributionRole.
- contributionDescription.
- featured.
- position.
- visible.

### MemberProduct

Connect TeamMember to existing Product records.

Include:
- memberId.
- productId.
- relationshipType.
- description.
- position.
- visible.

### MemberService

Connect TeamMember to existing ElementService records.

Include the member's role or contribution to the service.

### MemberExperience

Store professional positions and employment history.

### MemberEducation

Store education records.

### MemberCertification

Store certifications.

### Book and MemberBook

Book is the reusable book entity.

MemberBook connects a person to a book.

Relationship type:
- READ.
- AUTHORED.
- RECOMMENDED.

### MemberMilestone

Stores timeline milestones.

### MemberValue

Stores personal or professional values.

### MemberChannel

Stores public professional communication channels.

### MemberLink

Stores the Go Further links.

Every model must have:
- Appropriate IDs.
- Required indexes.
- Unique constraints where necessary.
- Created and updated timestamps where appropriate.
- Correct foreign keys.
- Safe deletion behaviour.

Use explicit relation tables instead of duplicating content.

# PART 8 — GALLERY

Route:

`/gallery`

This is a major public feature.

Build a premium visual archive for Kiregha Corp.

The gallery should present:
- Company events.
- Conferences.
- Workshops.
- Community activities.
- Team photographs.
- Project activities.
- Public appearances.
- Approved professional memories.

Do not automatically publish every uploaded image.

### Gallery homepage

Create:
- Hero introduction.
- Featured album or photographs.
- Category filters.
- Image grid.
- Search or filtering where useful.
- Optional year filters.
- Featured items.
- Gallery statistics based on real published records.

Suggested categories:

- All.
- Events.
- Conferences.
- Workshops.
- Projects.
- Team.
- Community.
- Other.

Make categories manageable in the CMS rather than permanently hardcoding them.

### Gallery database

Create GalleryAlbum.

Fields:
- title.
- slug.
- description.
- category.
- date.
- location.
- coverMediaAssetId.
- featured.
- status.
- visible.
- position.
- SEO metadata.

Create GalleryItem.

Fields:
- albumId.
- mediaAssetId.
- title.
- caption.
- altText.
- category.
- capturedAt.
- featured.
- published.
- position.
- consentConfirmed.
- rightsConfirmed.

Use the existing MediaAsset model.

Create GalleryItemMember as a many-to-many connection so a photograph may be associated with one or more team members.

Use an appropriate Project relationship where applicable.

### Gallery interactions

Implement:
- Responsive masonry or balanced grid layout.
- Image hover effects.
- Featured-image indicators.
- Smooth image opening transitions.
- Full-size lightbox.
- Next and previous navigation.
- Keyboard navigation.
- Escape to close.
- Image caption.
- Image date.
- Category metadata.
- Touch support.
- Lazy loading.
- Accessible alternative text.

The interface should feel like an editorial photography archive.

Use the existing Kiregha colour system and visual effects.

Do not sacrifice image quality for excessive decoration.

### Gallery administration

Create dedicated CMS modules:

/admin/gallery/albums

/admin/gallery/items

/admin/gallery/categories

Support:
- Album creation.
- Album editing.
- Album deletion with confirmation.
- Image uploads.
- Multiple uploads.
- Image ordering.
- Captions.
- Alternative text.
- Featured images.
- Member tagging.
- Project associations.
- Publication.
- Archiving.
- Image replacement.

Require administrative confirmation of the right to publish images and appropriate permission when identifiable people are shown.

Do not seed fake photographs, event memories or participants.

# PART 9 — SERVICE MARKETPLACE

Route:

`/marketplace`

This is different from the Products page.

Products are digital or physical product listings.

The Marketplace presents Kiregha Corp professional services and offers.

The eight periodic elements will form the main service categories.

The marketplace should make the periodic-element identity more visible.

### 9.1 Service offer database model

Create ServiceOffer.

Relate each offer to ElementService.

One ElementService may have multiple offers.

Fields:

- title.
- slug.
- elementServiceId.
- shortDescription.
- description.
- scope.
- deliverables.
- requirements.
- process.
- estimatedDuration.
- category.
- coverImage.
- gallery.
- currency.
- pricingMode.
- priceAmount.
- minimumPrice.
- maximumPrice.
- negotiability.
- featured.
- status.
- visible.
- position.
- SEO fields.

Use a suitable decimal database type for monetary values.

Default currency: USD.

Pricing modes:

- FIXED.
- STARTING_AT.
- RANGE.
- REQUEST_QUOTE.

Negotiability:

- NEGOTIABLE.
- NON_NEGOTIABLE.

Apply validation rules:
- Fixed pricing requires a valid amount.
- Starting prices require a minimum amount.
- Ranges require minimum and maximum amounts.
- Maximum must not be below minimum.
- Request-quote listings may have no amount.
- No zero or negative advertised prices.
- All prices must have an explicit currency.
- Negotiability must be clear on the public card and detail page.

Do not use floating-point arithmetic for stored monetary calculations.

### 9.2 Marketplace listing page

Display offers using their associated chemical element identity.

Each card should show:

- Atomic number.
- Chemical symbol.
- Service name.
- Short description.
- Starting price or price range.
- Negotiability.
- Main CTA.
- Details link.

Use each ElementService.accent for the visual treatment.

The existing DRC flag and mineral identity should remain the primary brand system.

Service cards may use the appropriate element-specific colour while keeping overall layout consistent.

### 9.3 Filters

Implement:

- Search.
- Element category.
- Service category.
- Minimum price.
- Maximum price.
- Price range.
- Negotiable / non-negotiable.
- Request a quote.
- Featured offers.

Use actual database values.

The filters must work on both desktop and mobile.

Avoid fake filter controls.

Where server-side filtering improves performance, implement validated query parameters.

Show the number of matching results.

Provide a clear empty state.

### 9.4 Individual service detail page

Route:

`/marketplace/[offerSlug]`

Use a premium two-column desktop layout.

LEFT COLUMN — SERVICE DETAILS

Contains:
- Service title.
- Element symbol and atomic number.
- Service overview.
- Description.
- Business problem.
- What is included.
- Deliverables.
- Requirements.
- Working process.
- Estimated duration.
- Related work.
- Additional information.

This column should follow normal page scrolling.

RIGHT COLUMN — PRICING AND ORDER INFORMATION

Create a sticky pricing panel on larger screens.

Display:
- Price.
- Currency.
- Negotiability.
- Payment arrangement.
- Included services.
- Main checkout button.
- WhatsApp contact.
- Email contact.

On mobile, stack the two sections naturally.

Do not create nested scroll containers that make the page difficult to use.

# PART 10 — PAYMENT PLANS AND PAYMENT DETAILS

Create ServicePaymentPlan.

Create ServicePaymentMilestone.

Each payment plan can be connected to multiple ServiceOffers.

Payment milestones must be individually editable.

Fields:

Payment plan:
- name.
- description.
- isDefault.
- enabled.
- position.

Payment milestone:
- paymentPlanId.
- label.
- percentage.
- description.
- isConditionalDiscount.
- conditionText.
- position.

Seed the following default plan using the exact intended business terms:

**Standard project payment arrangement**

1. 50% upfront.
2. 30% during the project.
3. 10% on delivery after testing.
4. The remaining 10% is waived as a loyalty discount, provided the customer claims it before the last payment. Otherwise, it is due with that last payment.

Display explanation:

"Prices are in USD. Offers are negotiable unless explicitly stated otherwise."

Keep this wording editable in the CMS.

Important:

- The nominal payment percentages must total 100%.
- Explain the conditional discount transparently.
- Show when the final 10% is waived.
- Show when the final 10% remains payable.
- Do not hide charges.
- Do not make claims that a discount is guaranteed without its stated condition.

The standard payment plan must be reusable and attachable to different service offers.

An administrator must be able to create different payment plans in the future.

# PART 11 — SERVICE CHECKOUT / ORDER EXPERIENCE

When a visitor clicks the main order or checkout button, open a polished modal.

This is an enquiry-and-order initiation flow, not an online card-payment gateway.

Do not implement credit-card payments or claim that a payment has been completed.

### Checkout modal

Show:
- Selected service.
- Associated periodic element.
- Displayed price or quotation status.
- Negotiability.
- Payment terms.
- Selected service details.
- Available contact methods.

Offer three methods:

1. WhatsApp.
2. Email.
3. Enquiry form.

### WhatsApp

Use the configured company WhatsApp number from SiteSettings.

Generate an encoded message containing:
- Service name.
- Offer URL.
- Interested customer message.
- Reference to the current offer.

If the WhatsApp number is not configured, do not create a broken link or display a fake number.

Allow the owner to configure it through the CMS.

### Email

Use the configured company email.

Initial company contact address:

kireghacorp@gmail.com

Use a mailto link with a prefilled subject and service details.

The email address must be editable in global settings.

### Enquiry form

Provide a form with:

- Full name.
- Email.
- Phone, optional.
- Company, optional.
- Selected service.
- Project description.
- Expected budget, optional.
- Preferred contact method.

Store form enquiries in ServiceEnquiry.

Use:
- Server-side Zod validation.
- Spam protection.
- Rate limiting.
- Appropriate privacy safeguards.
- Submission confirmation.
- Admin notification where email service is configured.

Create a private admin enquiry management screen.

Use the selected offer as a foreign-key relationship, not just an unverified text field.

The visitor must not have to re-select the service after opening its checkout modal.

# PART 12 — CENTRALIZED SITE SETTINGS

Extend SiteSettings with appropriate configuration:

- companyEmail.
- companyWhatsApp.
- companyPhone.
- companyLocation.
- marketplaceCurrency.
- defaultPaymentPlan.
- galleryEnable.
- marketplaceEnable.
- memberProfilesEnable.
- publicProfileSettings.
- contactInstructions.

Preserve existing settings.

Provide sensible defaults.

Do not hardcode a private phone number.

All public contact links must use configured values.

# PART 13 — NAVIGATION RESTRUCTURING

The website is growing.

The navbar must not become crowded.

Create a proper hierarchical navigation system.

Extend NavigationItem with a self-referencing parent-child relationship.

Support:
- Parent item.
- Child items.
- Position.
- Visibility.
- CTA status.
- Open in new tab.
- Optional icon.
- Optional description.
- Active states.
- Nested menu configuration.

Prevent circular parent relationships.

Limit nesting depth to three levels for usability.

### Proposed primary navigation

Use the following grouping as the initial structure:

COMPANY
- About Kiregha Corp.
- Our Team.
- Process.

EXPLORE
- Elements.
- Work.
- Gallery.
- Products.
  - From Us.
  - Sponsors & Collaborations.

MARKETPLACE
- Direct link.

DEV JOBS
- Direct link.

CONTACT
- Main CTA.

Preserve other useful existing navigation items if needed.

### Double-chevron interactions

Use an elegant double-chevron indicator for expandable navigation items.

Use the appropriate Lucide icon:

`chevrons-down`

When a menu is open, animate the indicator into the appropriate upward-facing state.

On desktop:
- Hover can open a menu.
- Click should also work.
- The menu should appear with a smooth opacity and position transition.
- Prevent accidental closure while the pointer moves into the menu.
- Keep the dropdown aligned to its parent.
- Support keyboard interaction.

On mobile:
- Use click-to-expand accordion navigation.
- Support nested items.
- Prevent horizontal overflow.
- Make the current page obvious.

Use accessible ARIA attributes.

The CMS must allow administrators to:
- Create parent navigation groups.
- Create child links.
- Reorder groups.
- Reorder children.
- Enable or disable entries.
- Change labels and destinations.
- Change CTA status.

Do not hardcode menu content in the navbar component.

Fetch enabled navigation records from the CMS.

Keep the navbar compact, elegant and responsive.

# PART 14 — ADMIN DASHBOARD AND CMS

All new features must be manageable from the existing admin dashboard.

Add the following sections, grouped logically.

### PEOPLE & PROFILES

- Team members.
- Member pages.
- Founder notes.
- Biography.
- Education.
- Certifications.
- Experiences.
- Expertise.
- Products involved in.
- Projects involved in.
- Books.
- Milestones.
- Values.
- Official channels.
- Go Further links.
- Member contact submissions.

### GALLERY

- Albums.
- Images.
- Categories.
- Member tags.
- Project associations.

### MARKETPLACE

- Service offers.
- Element associations.
- Pricing.
- Payment plans.
- Payment milestones.
- Service enquiries.

### EXISTING CMS

Preserve:
- Pages.
- Elements.
- Projects.
- Products.
- Jobs.
- Process.
- Team.
- Testimonials.
- FAQs.
- Navigation.
- Media.
- Settings.
- Administrators.
- Enquiries.

Avoid duplicate menu items when a module already exists.

### CMS editing requirements

All new modules must provide real CRUD operations.

Create:
- Validated create forms.
- Edit forms.
- Data tables.
- Search.
- Filters.
- Sorting.
- Pagination where useful.
- Confirmation dialogs.
- Publication controls.
- Reordering.
- Media management.
- Loading and error states.
- Preview before publication.

A page should never be published merely because an administrator saved a draft.

Every content entity must have appropriate visibility or publication rules.

An item referenced by a public relationship must still be checked for its own publication status.

Deleting a book must not accidentally delete a person's entire biography.

Deleting a gallery image must not delete an unrelated project.

Use safe relation behaviour and explicit delete rules.

# PART 15 — FLEXIBLE PAGE AND SECTION BUILDER

The CMS must be scalable.

Use the existing Page and PageSection architecture for company pages.

Use TeamMemberPage and TeamMemberPageSection for member pages.

Each page must allow:
- Creating sections.
- Editing sections.
- Removing sections.
- Reordering sections.
- Enabling and disabling sections.
- Previewing draft sections.
- Publishing pages.
- Managing page-specific SEO.

Create typed section renderers.

For team profile pages, support:

- ProfileHero.
- FounderNote.
- Biography.
- ProductsInvolved.
- Expertise.
- JourneyTimeline.
- Values.
- OfficialChannels.
- GoFurther.
- Education.
- Certifications.
- Experience.
- Services.
- Books.
- Milestones.
- WorkGrid.
- ContactMethods.
- CollaborationCTA.
- RichText.

For public company pages, support:

- GalleryPreview.
- MarketplacePreview.
- ServiceOfferGrid.
- ProductGrid.
- TeamGrid.
- Other existing section types.

Use Zod validation for each section content type.

Important architectural boundary:

Use relational records for books, projects, expertise, products, experiences, milestones, values, gallery entries and service offers.

Use JSON only for flexible layout configuration and section-specific presentation settings.

Do not build a giant generic JSON CMS where every piece of data is unstructured.

# PART 16 — SEEDING AND CONTENT QUALITY

Update the seed system safely.

Use the existing `portfolio.ts` file as a source for verified founder portfolio information where appropriate.

Use its:
- Personal information.
- Biography.
- Journey.
- Education.
- Experiences.
- Certifications.
- Expertise.
- Projects.

Do not fabricate additional people.

Seed one founder profile using confirmed information only.

Preserve accurate dates, roles and project contributions.

Where source information requires confirmation, keep the affected section as a draft or flag it for owner review rather than publishing questionable claims.

Do not invent:
- Team members.
- Books read.
- Books written.
- Sponsors.
- Collaborations.
- Personal values.
- Events attended.
- Photographs.
- Client endorsements.
- Job vacancies.
- Service prices.
- Business metrics.

The Gallery should initially be empty until actual photographs are uploaded.

The new member book sections should be empty if no confirmed books are supplied.

Seed the default payment plan described in Part 10.

Create draft ServiceOffers related to the existing eight ElementService records if appropriate.

Populate their initial descriptions using the actual ElementService descriptions.

Do not assign invented prices.

Keep these offers in draft/unpublished state until the owner configures and approves their pricing and terms.

Do not create fictional marketplace purchases.

Products and job seeds must preserve the existing approved data from previous phases.

Make the seed script idempotent.

Never overwrite manually edited content.

# PART 17 — VISUAL EXPERIENCE AND ANIMATIONS

Retain the existing premium motion system.

Apply it consistently to these new pages.

### Team profile pages

- Smooth hero entrance.
- Portrait image reveal.
- Editorial section transitions.
- Staggered expertise cards.
- Journey timeline animation.
- Project card interactions.
- CTA transitions.

### Gallery

- Image reveal.
- Smooth category transitions.
- Lightbox opening and closing.
- Responsive masonry layout.
- Featured image treatment.

### Marketplace

- Element-colour service cards.
- Subtle metallic or crystalline accents.
- Smooth filter changes.
- Price panel transitions.
- Checkout modal animation.
- Clear hover and focus states.

Use existing Motion for React implementation.

Respect reduced-motion preferences.

Avoid heavy animations on devices with limited processing power.

Maintain accessible interactions.

# PART 18 — SECURITY AND PRIVACY

All administrative content operations must be authenticated and authorized on the server.

Check permissions independently for:
- Server Actions.
- Route Handlers.
- File uploads.
- Publication.
- Deletion.
- Relationship changes.

Apply:
- Zod validation.
- Rate limiting.
- CSRF protection where appropriate.
- Rich-text sanitization.
- Upload MIME and size validation.
- Secure media management.
- Audit logging.
- Private enquiry access.
- Draft content isolation.

Ensure private team details never leak through public APIs, page metadata or cached pages.

Do not expose private emails, phone numbers or unpublished profile details.

Only public channels should be rendered publicly.

Review gallery publication permissions and identifiable people.

Use correct cache revalidation when content is created, updated, unpublished or deleted.

# PART 19 — SEO AND PERFORMANCE

Implement:
- Dynamic metadata for each team member.
- Dynamic profile subpage metadata.
- Dynamic gallery and album metadata.
- Marketplace service metadata.
- Canonical URLs.
- Open Graph images.
- Sitemap updates.
- Robots rules.
- Appropriate structured data.

Use appropriate profile structured data only when factual and applicable.

Do not expose drafts in the sitemap.

Use optimized images.

Lazy-load gallery items.

Use pagination or incremental loading for large galleries.

Ensure marketplace filters are efficient.

Use database indexes for:
- Slugs.
- Publication states.
- Sort positions.
- Relationships.
- Gallery dates.
- Service offer prices.
- Job and product visibility.

Do not fetch all gallery media or all member records unnecessarily.

# PART 20 — TESTING AND ACCEPTANCE CRITERIA

## Team profiles

[ ] A team member has a unique public slug.

[ ] Main profile page works.

[ ] Bio page works.

[ ] Portfolio page works.

[ ] Contact page works.

[ ] Founder's note is CMS-controlled.

[ ] Products are relationally linked.

[ ] Projects are relationally linked.

[ ] Experiences are manageable.

[ ] Expertise is manageable.

[ ] Books support READ and AUTHORED relationships.

[ ] Milestones are editable.

[ ] Values are editable.

[ ] Official channels are editable.

[ ] Go Further links are editable.

[ ] Contact messages are private and stored.

## Gallery

[ ] Albums can be created and published.

[ ] Images can be uploaded.

[ ] Images can be categorized.

[ ] Images can be associated with team members.

[ ] Images can be associated with projects.

[ ] Captions and alternative text work.

[ ] Featured images work.

[ ] Lightbox works.

[ ] Gallery is responsive.

[ ] Unpublished media stays private.

## Marketplace

[ ] Service offers connect to periodic elements.

[ ] Element-specific colours work.

[ ] Pricing is stored correctly.

[ ] USD is displayed correctly.

[ ] Negotiability is explicit.

[ ] Price filters work.

[ ] Service detail pages work.

[ ] Payment plans are displayed.

[ ] Payment milestones are accurate.

[ ] Conditional loyalty discount is explained.

[ ] Checkout modal works.

[ ] WhatsApp option respects configured contact details.

[ ] Email option works.

[ ] Enquiry form works.

[ ] Enquiries are stored privately.

[ ] No card-payment processing is falsely represented.

## Navigation

[ ] Navigation supports parent-child links.

[ ] Double-chevron indicators work.

[ ] Dropdowns work on hover and click.

[ ] Keyboard navigation works.

[ ] Mobile accordion works.

[ ] Navigation is CMS-controlled.

[ ] There are no duplicate or broken links.

## CMS and database

[ ] No duplicate models were created.

[ ] New migrations preserve existing records.

[ ] All new management modules have functional CRUD.

[ ] Relationships work correctly.

[ ] Publication and visibility controls work.

[ ] All relevant actions are authorized server-side.

[ ] CMS changes correctly update public pages.

[ ] Seed execution is repeatable and safe.

## Quality

[ ] TypeScript checks pass.

[ ] ESLint passes.

[ ] Database validation passes.

[ ] Relevant automated tests pass.

[ ] Production build succeeds.

[ ] Mobile and desktop layouts are tested.

[ ] No major existing feature has regressed.

# PART 21 — DELIVERY ORDER

Execute the work in controlled phases.

1. Repository audit and schema reconciliation.
2. Database design and reviewed migrations.
3. TeamMember extension and member profile routing.
4. Member biography and portfolio data management.
5. Member contact management.
6. Gallery models and upload management.
7. Gallery frontend and lightbox.
8. ServiceOffer and payment architecture.
9. Marketplace administration.
10. Marketplace public pages and checkout modal.
11. Nested navigation architecture.
12. Navigation CMS and frontend.
13. Seed and content migration.
14. Security verification.
15. SEO and responsive optimization.
16. Full automated testing.
17. Vercel deployment preparation.

Do not attempt to make all features look complete before the database and backend operations actually work.

Keep the development build runnable.

At the completion of each phase, report actual files changed, migrations created, tests passed and remaining work.

# FINAL OBJECTIVE

Kiregha Corp should provide:

- A premium company website.
- Public personal profiles for its team.
- Proper biographies and individual portfolios.
- A visual company and event gallery.
- A service marketplace connected to the periodic elements.
- Clear service prices and payment terms.
- A professional order-enquiry experience.
- A compact hierarchical navigation system.
- A CMS that can scale as the company and team grow.

The database must support relationships and future expansion without repeatedly restructuring the foundation.

The visual identity must remain unmistakably Kiregha Corp: Congolese, mineral-inspired, professional and internationally competitive.

**KIREGHA CORP — ELEMENTS OF PROGRESS.**