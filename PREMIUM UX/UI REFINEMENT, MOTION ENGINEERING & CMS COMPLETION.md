# KIREGHA CORP — PHASE 2
## PREMIUM UX/UI REFINEMENT, MOTION ENGINEERING & CMS COMPLETION

You are continuing an existing, deployed project. You are NOT starting a new project.

Live implementation:
https://kiregha-corp-ltd.vercel.app/

Primary design reference:
https://www.sevenxhq.com/

Admin:
https://kiregha-corp-ltd.vercel.app/admin/login

Your responsibility is to act as a Senior Creative Developer, Motion Designer, UI/UX Architect, Frontend Engineer and Full-Stack Engineer.

The current Kiregha Corp implementation is already a strong foundation. Acknowledge and preserve the work completed so far.

The objective is to raise its visual sophistication, interaction quality, typography, navigation, DRC identity and administrative functionality.

DO NOT discard the existing project or rebuild the website from scratch.

---

# PHASE A — UNDERSTAND AND PRESERVE THE EXISTING IMPLEMENTATION

Before editing:

1. Inspect the entire repository.
2. Inspect the existing homepage and all public pages.
3. Inspect every admin route and sidebar entry.
4. Inspect the existing `kiregha-mark.svg` file.
5. Inspect the existing global CSS and design tokens.
6. Inspect all installed dependencies.
7. Inspect existing Motion/Framer Motion implementations.
8. Inspect the current Prisma database schema and migrations.
9. Inspect authentication and authorization.
10. Inspect current CMS content and publication logic.

Check the following existing public routes:

- /
- /elements
- /elements/[slug]
- /process
- /work
- /work/[slug]
- /about
- /contact
- /privacy
- /terms

Keep existing functionality, working routes, existing content, branding decisions and architecture.

Do not introduce a second design system alongside the existing one.

Do not replace existing working implementations merely because you prefer a different component.

Only refactor when there is a concrete improvement.

Before changing database models, understand their relationships and existing records.

Use incremental Prisma migrations. Never delete existing production data.

The reference website is SevenX. Study its sophistication, use of space, typography, interactions, presentation and visual rhythm.

Do not copy its assets, source code, identity or exact design.

Kiregha Corp must remain visually and conceptually distinctive.

---

# PHASE B — BRAND IDENTITY: MAKE THE DRC VISIBLE

The current Kiregha Corp website needs a stronger Democratic Republic of Congo visual identity.

The DRC identity must be recognizable without overwhelming the premium technology aesthetic.

## B1. Introduce the national colour system

Use these primary colour tokens:

DRC_FLAG_BLUE: #007FFF
DRC_FLAG_YELLOW: #F7D618
DRC_FLAG_RED: #CE1021

Supporting mineral colours:

COBALT: #365CC5
COPPER: #B96B43
MINERAL_GOLD: #D8AE42

Existing dark surfaces should remain part of the visual identity:

OBSIDIAN: #080B12
GRAPHITE: #101725
ELEVATED: #172236

Primary light surface:

IVORY: #F5F3ED

Use CSS variables in the existing Tailwind CSS v4 design-token system.

Do not scatter arbitrary hexadecimal values across components.

Define semantic tokens for:
- Brand primary.
- Brand secondary.
- Brand accent.
- Brand danger.
- Interactive states.
- Dark surfaces.
- Light surfaces.
- Text colours.
- Borders.
- Focus rings.

The flag's three colours must become recognizable brand accents.

Use deliberate combinations:
- Cobalt/electric blue for identity and interactive elements.
- Yellow/gold for important highlights.
- Red for controlled energy and emphasis.
- Copper for mineral references.

Avoid turning every card into a three-colour gradient.

## B2. Refine kiregha-mark.svg

Locate the existing asset:

kiregha-mark.svg

Inspect its SVG paths and original geometry.

The existing design must be preserved as much as possible.

Apply a sophisticated DRC-inspired colour treatment.

Preferred treatment:
- Blue as the dominant visual surface.
- Yellow as a geometric accent.
- Red as an additional independent accent.

Where the SVG geometry supports it, use separate path fills.

Where appropriate, use an SVG gradient or carefully layered fills.

Do not distort the original shape or create an unrelated new logo.

Create and test:
- Full-colour logo on dark background.
- Full-colour logo on light background.
- Monochrome fallback.
- Favicon.
- Small navbar rendering.

Maintain strong readability at small sizes.

Do not simply add a DRC flag beside the original logo.

The logo itself should carry the visual identity.

## B3. Integrate mineral-inspired details

Use restrained visual elements inspired by:
- Cobalt.
- Copper.
- Gold.
- Lithium.
- Crystalline structures.
- Geological cross-sections.
- Mineral surfaces.
- Technical engineering diagrams.

Use original SVGs, CSS and properly licensed assets.

Do not turn the website into a mining-industry website.

Maintain the software engineering and digital product positioning.

---

# PHASE C — MOTION ENGINEERING

THIS IS ONE OF THE MOST IMPORTANT IMPROVEMENTS.

The current website needs more sophisticated motion when scrolling and interacting.

First inspect the existing animation library.

If Motion for React is already installed, continue using it.

Otherwise, evaluate and install the appropriate compatible version:

motion

Use imports from:

motion/react

Avoid maintaining two animation libraries for the same purpose without a strong reason.

## C1. Scroll-triggered animations

Create a consistent animation system for all public pages.

Implement:

1. Section entrance animations.
2. Staggered text reveals.
3. Staggered service-element reveals.
4. Portfolio card reveals.
5. Process-stage progression.
6. Subtle image parallax.
7. Animated horizontal marquees.
8. Section transition effects.
9. Text reveal effects where appropriate.
10. Scroll-linked visual indicators.

Use Motion features such as:
- whileInView.
- variants.
- viewport configuration.
- useScroll.
- useTransform.
- useSpring.
- useMotionValue.

Create reusable animation components or hooks.

Suggested components:

- RevealSection.
- StaggerContainer.
- StaggerItem.
- TextReveal.
- ParallaxImage.
- MagneticButton.
- ScrollProgress.
- PointerGlow.

Do not duplicate animation logic throughout the application.

### Animation behaviour

The animations should feel premium, deliberate and fluid.

Prefer:
- Fade and translate.
- Staggered sequences.
- Controlled scaling.
- Spring-based movement.
- Subtle parallax.
- Soft transitions.
- Natural easing.

Avoid:
- Excessive bouncing.
- Random movements.
- Flashing effects.
- Long entrance delays.
- Animations that block reading.
- Excessive animation on every element.

The website should feel alive without looking like an animation demonstration.

## C2. Mouse movement shadow tracker

Create a premium pointer-following light/shadow effect.

This is an important visual detail.

Implement a reusable PointerGlow component.

Expected behaviour:

- A soft radial glow follows the mouse position.
- The light has a subtle trailing effect.
- The light responds smoothly rather than jumping.
- Different surfaces may use slightly different glow intensities.
- Use cobalt and electric blue for dark surfaces.
- Use extremely subtle neutral or warm lighting on light surfaces.
- Do not cover or interfere with interactive components.

Use Motion values and spring interpolation instead of repeatedly triggering React state updates on pointer movement.

Prefer a radial-gradient technique driven by CSS custom properties or a lightweight motion element.

Desktop behaviour only.

Disable on:
- Touch devices.
- Reduced-motion preferences.
- Environments without an appropriate fine pointer.

Do not replace the browser cursor with an inaccessible custom cursor.

Ensure that links and buttons remain easy to use.

## C3. Interactive elements

Improve the interaction quality of:

- Buttons.
- Navigation links.
- Dropdowns.
- Periodic element cards.
- Project cards.
- CTA components.
- Process stages.
- Form controls.

Implement restrained magnetic movement where appropriate.

Buttons should have clear hover, active, disabled and focus states.

Element cards should respond with subtle depth, border illumination and controlled movement.

---

# PHASE D — PREMIUM LOGO LOADING EXPERIENCE

Create a distinctive loading component using the actual Kiregha logo.

Component suggestion:

KireghaLoader

It must use the existing `kiregha-mark.svg` asset.

Do not create an unrelated spinning circle or generic loading animation.

## Animation direction

Create an original sequence:

1. The background transitions into a deep obsidian surface.
2. The Kiregha geometric mark appears.
3. The SVG geometry is revealed with a subtle drawing or masking effect where technically suitable.
4. The blue, yellow and red brand colours illuminate in sequence.
5. A subtle mineral-inspired glow develops around the mark.
6. The company name fades into view.
7. The tagline "ELEMENTS OF PROGRESS" appears.
8. The loader transitions smoothly into the actual page.

Possible supporting details:
- Thin orbiting geometry.
- Subtle particle movement.
- Animated linear progress indicator.
- Fine geometric outlines.

Use restraint.

The brand mark must remain the focal point.

## Technical requirements

- Avoid artificial delays that slow down navigation.
- Show the loader only while real initial or route content is loading.
- Do not replay a full-screen loader on every ordinary internal navigation.
- Use appropriate Next.js loading.tsx or controlled application loading states.
- Avoid layout shifts.
- Respect prefers-reduced-motion.
- Ensure the page remains accessible.
- Ensure the loader cannot become permanently stuck.
- Hide it immediately when loading completes.

The animation must be production-quality, not merely decorative.

---

# PHASE E — TYPOGRAPHY AND GRID REFINEMENT

Current concerns:

1. Large headings sometimes hide smaller text.
2. Typography hierarchy is inconsistent.
3. Text on light backgrounds sometimes uses insufficient contrast.
4. The overall grid needs better alignment.
5. Section spacing and composition need further refinement.

Address these globally.

## E1. Typography

Preserve the existing intended font direction where possible.

Establish a consistent type scale using CSS clamp().

For example, define responsive tokens for:

- Display.
- H1.
- H2.
- H3.
- H4.
- Body large.
- Body.
- Body small.
- Eyebrow.
- Metadata.

Never allow headings to overlap other text.

Do not use fixed heights that cause text clipping.

Use appropriate:
- line-height.
- letter-spacing.
- max-width.
- font-weight.
- responsive sizing.
- text wrapping.

Hero titles should have controlled line lengths.

Use text-wrap: balance where useful.

Long headings must wrap naturally.

On smaller screens, avoid oversized display text that pushes the supporting text off-screen.

Every page must have a clear typographic hierarchy.

## E2. Contrast and readability

Fix the grey-text-on-white-background problem.

Ordinary body text must have sufficient contrast.

Aim for WCAG AA:
- 4.5:1 for regular text.
- 3:1 for large text.

Do not use pale grey text on white backgrounds for essential descriptions.

Define separate semantic text tokens for:
- Text on dark backgrounds.
- Text on light backgrounds.
- Muted text on dark surfaces.
- Muted text on light surfaces.
- Metadata.
- Disabled content.

Every light editorial section must have an appropriate dark text treatment.

Every dark section must retain comfortable readability.

Do not solve contrast issues by making every element pure black.

## E3. Grid system

Establish a coherent layout grid.

Desktop:
- 12-column grid.
- Consistent horizontal gutters.
- Consistent content width.
- Aligned section boundaries.
- Consistent card spacing.
- Clear visual hierarchy.

Suggested maximum content width:

1280px to 1400px, depending on the existing composition.

Tablet:
- 8-column adaptive grid.

Mobile:
- 4-column grid or an equivalent responsive composition.

Use CSS Grid and Flexbox appropriately.

Avoid excessive absolute positioning.

Do not align content with arbitrary margins.

Ensure section titles, cards, descriptions and CTAs follow a consistent grid.

Improve:
- Hero composition.
- Periodic table alignment.
- Process progression layout.
- Portfolio layout.
- Footer alignment.
- Admin dashboard grid.

The website should have a recognizable layout rhythm from the first section to the footer.

---

# PHASE F — NAVIGATION AND HOVER MENUS

The navigation requires a more sophisticated interactive experience.

Build a deliberate mega-menu system.

## F1. Navigation behaviour

When hovering over a navigation item with children:

- Display its corresponding dropdown or mega menu.
- Use smooth opacity and position transitions.
- Maintain a coherent menu alignment.
- Avoid accidental menu overlaps.
- Avoid content appearing outside the dropdown boundaries.
- Keep the interaction responsive.

Implement both pointer and keyboard interaction.

Requirements:
- Hover support on desktop.
- Focus support for keyboard navigation.
- Click-to-open on touch devices.
- Escape key closes menus.
- Click outside closes menus.
- Appropriate ARIA attributes.
- Visible keyboard focus.
- No inaccessible hover-only navigation.

## F2. Recommended mega-menu content

Elements:

Display the eight periodic elements:

Si — Silicon
Fe — Iron
Cu — Copper
Au — Gold
Co — Cobalt
Ag — Silver
Ti — Titanium
Li — Lithium

Show their atomic numbers and service descriptions.

Provide a clear link to the complete Elements page.

Work:

Display selected published projects and a link to the full portfolio.

Process:

Allow access to the methodology stages where dedicated public routes exist.

Story:

Link to company information and mission.

Avoid adding unnecessary dropdowns to simple links.

Do not expose unpublished content in navigation.

## F3. Mobile navigation

Create an accessible mobile menu.

Use a suitable shadcn/ui Sheet or Drawer if already available.

Add smooth transitions.

Keep navigation readable.

Do not use desktop hover interactions on mobile.

---

# PHASE G — PUBLIC WEBSITE EXPERIENCE

Improve the existing public pages without removing their current content.

## Homepage

Refine:
- Hero.
- Logo presentation.
- Headline hierarchy.
- CTA buttons.
- Marquee.
- Brand story.
- Periodic element architecture.
- Process.
- Selected work.
- Company differentiators.
- Contact CTA.
- Footer.

Use subtle DRC colour accents throughout.

The homepage must feel like a coherent premium product.

The current empty work state should be improved.

Do not repeat the same placeholder message twice.

When there are no published case studies, display a designed empty state with a clear invitation to discuss a project.

Never invent projects or business results.

## Elements

Make the periodic-element grid visually distinctive.

Improve:
- Card proportions.
- Atomic number placement.
- Chemical symbol typography.
- Hover depth.
- Category accents.
- Responsive alignment.
- Detail-page transitions.

Keep the chemical symbols and atomic numbers accurate.

## Process

Create a more expressive four-stage process experience.

Use:
- Connected visual progression.
- Active stage indicators.
- Smooth reveal animations.
- Subtle geometric details.
- Clear deliverables.

## Work

Create visually rich project cards and case-study pages.

Preserve the current publication and approval rules.

Do not publish unapproved case studies.

## About

Improve storytelling through:
- Editorial typography.
- Timeline presentation when genuine milestones exist.
- Mineral-inspired graphics.
- Strong content hierarchy.
- Mission and vision presentation.

Do not invent company history.

## Contact

Make the form easier to use.

Add:
- Smooth focus states.
- Clear input labels.
- Validation messages.
- Submission feedback.
- Accessible success and error states.

Preserve existing backend submission functionality.

---

# PHASE H — COMPLETE THE ADMIN DASHBOARD

THIS IS A CRITICAL FUNCTIONALITY TASK.

The existing admin interface has many navigation entries but they must correspond to real, working management pages.

Do not leave placeholder pages or decorative links.

First inspect all existing backend services, database entities, Server Actions and Route Handlers.

Reuse working implementations.

Only create new functionality where it is actually missing.

## H1. Separate authentication from dashboard layout

The login route:

/admin/login

must have its own independent authentication layout.

Do not display the admin sidebar before authentication.

The login page should contain:
- Kiregha Corp logo.
- DRC-inspired identity.
- Administrator access heading.
- GitHub authentication button.
- Clear authorization messaging.
- Proper responsive layout.

The admin dashboard sidebar must only appear for authenticated administrators with valid permissions.

All protected routes must verify the user's session server-side.

## H2. Required functional pages

Implement dedicated routes:

/admin
/admin/pages
/admin/pages/new
/admin/pages/[id]/edit

/admin/elements
/admin/elements/new
/admin/elements/[id]/edit

/admin/projects
/admin/projects/new
/admin/projects/[id]/edit

/admin/process
/admin/process/new
/admin/process/[id]/edit

/admin/team
/admin/team/new
/admin/team/[id]/edit

/admin/testimonials
/admin/testimonials/new
/admin/testimonials/[id]/edit

/admin/faqs
/admin/faqs/new
/admin/faqs/[id]/edit

/admin/enquiries
/admin/enquiries/[id]

/admin/navigation
/admin/media
/admin/settings
/admin/administrators

Adapt paths if the existing project already has a sound routing convention.

## H3. CRUD functionality

Every applicable module must support actual database-backed operations.

CREATE:
- Real forms.
- Validation.
- Save functionality.
- Success and error feedback.

READ:
- Data tables or appropriate structured lists.
- Search.
- Filters.
- Sorting where useful.
- Pagination when appropriate.

UPDATE:
- Edit forms populated from actual database data.
- Save changes.
- Publication controls.
- Updated timestamps.

DELETE:
- Confirmation dialog.
- Appropriate relationship checks.
- Safe deletion or archival where needed.

Do not build mock tables populated with hardcoded arrays.

Use the real existing database.

## H4. Content visibility controls

The admin must have control over what appears publicly.

Implement the appropriate publication and visibility fields for:

- Pages.
- Page sections.
- Elements.
- Projects.
- Process stages.
- Team members.
- Testimonials.
- FAQs.
- Navigation items.

Possible states:

DRAFT
PUBLISHED
ARCHIVED

Optional visibility switch where appropriate.

An unpublished or disabled item must not appear in the public website.

The public website must query only eligible content.

## H5. Public content mapping

Use the existing data models where they already satisfy the requirements.

The expected relationships are:

Pages → Public website pages.

Page sections → Homepage and other page sections.

Elements → Periodic services and detail pages.

Projects → Portfolio and case studies.

Process stages → Public process page.

Team → Public team section when enabled.

Testimonials → Public testimonials when approved.

FAQs → Public FAQ section when enabled.

Navigation → Public navigation menus.

Media → Images and assets referenced by published content.

Site settings → Global brand, contact details, footer and SEO.

Enquiries → Private administration only.

Administrators → Private user management only.

Make publication state and visibility explicit.

Do not render private admin records in public queries.

## H6. Admin dashboard usability

Improve the admin interface itself.

Use:
- Clear sidebar grouping.
- Active navigation states.
- Breadcrumbs.
- Page titles.
- Descriptive subtitles.
- Search and filters.
- Consistent table patterns.
- Form sections.
- Save and publish actions.
- Confirmation dialogs.
- Loading skeletons.
- Empty states.
- Toast notifications.

Sidebar groups:

CONTENT
- Pages
- Elements
- Projects
- Process

COMPANY
- Team
- Testimonials
- FAQs

OPERATIONS
- Enquiries

CONFIGURATION
- Navigation
- Media
- Settings

ACCESS CONTROL
- Administrators (OWNER only)

The overview page should show relevant real metrics.

Do not expose menu items to users who do not have permission to access them.

Remember that hiding sidebar links is not authorization. Server-side checks remain mandatory.

## H7. Permissions

OWNER:
Full access, including administrator management.

EDITOR:
Content management according to assigned permissions.

Enquiries and administrator management must remain restricted according to authorization rules.

Each protected operation must independently check permissions.

---

# PHASE I — SECURITY AND DATA CONSISTENCY

Preserve the existing authentication system where it is already correct.

Do not replace working GitHub OAuth without necessity.

Check:

- Session validation.
- Role checks.
- Server Action authorization.
- Route Handler authorization.
- Database access boundaries.
- Input validation.
- Media upload restrictions.
- CSRF protections where applicable.
- Rate limiting.
- Rich-text sanitization.
- Draft publication access.
- Private enquiry data.

The admin login page must not expose authenticated dashboard content.

Do not rely exclusively on middleware redirects.

Every mutation must verify the user and permissions at the point of execution.

Use transactions where necessary.

Avoid exposing private content through public caches or metadata.

Ensure updates correctly invalidate the affected public routes or cache tags using the installed Next.js version's APIs.

---

# PHASE J — RESPONSIVENESS, ACCESSIBILITY AND PERFORMANCE

Test all major layouts at:

- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Check:
- Horizontal overflow.
- Text collisions.
- Navigation usability.
- Grid alignment.
- Hero dimensions.
- Image crops.
- Card dimensions.
- Footer responsiveness.
- Admin usability.

Accessibility:
- Semantic headings.
- Accessible forms.
- Keyboard navigation.
- Visible focus states.
- Appropriate contrast.
- ARIA attributes where necessary.
- Reduced-motion support.

Performance:
- Avoid unnecessary client components.
- Avoid excessive animation workloads.
- Use optimized images.
- Lazy-load non-critical images.
- Avoid expensive pointer event updates.
- Prevent layout shifts.
- Avoid large unnecessary JavaScript bundles.

Do not compromise accessibility for visual effects.

---

# PHASE K — IMPLEMENTATION WORKFLOW

Work incrementally.

Do not attempt to replace every page in one uncontrolled operation.

Follow this order:

1. Repository and baseline audit.
2. DRC brand colour integration.
3. SVG logo refinement.
4. Typography and contrast corrections.
5. Grid and spacing refinement.
6. Global navigation and mega menus.
7. Scroll animation system.
8. Mouse-following shadow effect.
9. Premium logo loader.
10. Public page refinements.
11. Admin login layout separation.
12. Admin dashboard CRUD implementation.
13. Public CMS integration.
14. Security verification.
15. Responsive and accessibility testing.
16. Production build and Vercel readiness.

After each phase:

- Run TypeScript checks.
- Run ESLint.
- Fix regressions.
- Test the affected routes.
- Preserve working features.

Use Playwright if configured to validate real interactions.

Do not claim that functionality works merely because a page renders.

Test CRUD operations against the actual database.

Do not perform destructive production migrations.

Do not commit secrets or local environment files.

---

# FINAL ACCEPTANCE CRITERIA

The refinement is complete when:

[ ] Existing project architecture and working features are preserved.

[ ] The Kiregha mark has an elegant DRC-inspired multi-colour treatment.

[ ] The DRC identity is visible but sophisticated.

[ ] The website has a coherent grid and typography system.

[ ] No major headings overlap smaller text.

[ ] Light backgrounds have readable text contrast.

[ ] Scroll-triggered animations work smoothly.

[ ] Mouse-following shadow/spotlight works on compatible desktop devices.

[ ] Reduced-motion settings are respected.

[ ] The Kiregha logo has a premium animated loading experience.

[ ] Navigation dropdowns work on hover, keyboard and touch.

[ ] All eight periodic elements remain accurate and manageable.

[ ] Public pages have been visually refined.

[ ] Admin login is separate from the authenticated dashboard.

[ ] All sidebar entries lead to dedicated functional pages.

[ ] All management modules have working CRUD functionality where applicable.

[ ] Public content is connected to database-managed records.

[ ] Publication and visibility controls work.

[ ] Enquiries and administrator records remain private.

[ ] Server-side authorization is enforced.

[ ] Existing database records remain intact.

[ ] Mobile, tablet and desktop layouts are tested.

[ ] Production build succeeds.

[ ] No significant regressions are introduced.

# FINAL DELIVERABLE

At the end, provide:

1. What existing work was preserved.
2. What visual improvements were implemented.
3. How the DRC logo and colour system were changed.
4. Which animation components were added.
5. Which admin modules became functional.
6. Which public sections are CMS-controlled.
7. Database changes and migration instructions.
8. Security improvements.
9. Testing results.
10. Any remaining incomplete functionality.

Do not stop at a progress report. Implement the changes in the actual repository.

The final result must feel like a premium, internationally competitive Congolese software engineering company.

**KIREGHA CORP — ELEMENTS OF PROGRESS.**