# Phase 04 — HENDRIX Photography

You are continuing development of the HENDRIX personal website.

Before starting:
- Read AGENTS.md.
- Read docs/PRODUCT_BRIEF.md.
- Read docs/INFORMATION_ARCHITECTURE.md.
- Read docs/DESIGN_SYSTEM.md.
- Read docs/CONTENT_GUIDE.md.
- Read docs/PHASE_CHECKLIST.md.
- Inspect the existing homepage, About page and Projects implementation.

## Objective

Build the dedicated photography experience for HENDRIX.

The photography identity is called Hendrix Photos.

IMPORTANT: The owner wants the gallery structure built first. Original photographs will be supplied later.

Do not use stock photography, AI-generated photographs, unrelated images or invented personal photographs.

## 1. Photography page — /photography

Create a dedicated photography page with:

- Editorial introduction.
- Hendrix Photos identity.
- Short, natural introduction to photography as a form of visual storytelling.
- A prominent gallery section.
- Clear visual hierarchy.
- A layout that accommodates different image orientations.

The page should feel like a photography journal or curated visual archive.

Avoid making it look like a generic stock photography website.

## 2. Gallery structure

Build a reusable, responsive gallery component.

Support:
- Portrait photographs.
- Landscape photographs.
- Square photographs.
- Different image aspect ratios.
- Responsive image grids.
- Consistent spacing.
- Elegant image presentation.
- Accessible image descriptions.

Use a maintainable data-driven structure.

Create a central photography data file that will make adding original photographs later straightforward.

Each photograph should support:
- Unique ID.
- Image source.
- Title.
- Caption or description.
- Collection/category.
- Date, if provided.
- Image orientation.
- Optional location, if approved by the owner.

Do not invent image metadata.

## 3. Collections

Prepare the gallery architecture for these possible collections:

- Street
- Architecture
- Nature
- Travel
- Everyday Moments

Only display collection filters when there is actual content to filter.

Do not create non-functional buttons or decorative controls.

## 4. Empty gallery experience

Since the owner has not supplied the original photographs yet:

- Create an intentional empty state.
- Explain subtly that photographs will be added to the collection.
- Maintain the editorial appearance.
- Do not fill the gallery with fake images.
- Do not make the page look unfinished or broken.

The layout should be ready to populate with original photographs later.

## 5. Individual photograph viewing

Prepare a reusable photograph detail experience.

When photographs are eventually added, visitors should be able to:
- Open a photograph.
- View it at a larger size.
- Read its title and caption.
- See its collection.
- Navigate back to the gallery.

Do not create fake photographs or fake detail pages.

## 6. Homepage integration

Update the existing homepage photography preview to link to /photography.

Preserve the Hendrix Photos identity.

Do not disrupt other homepage sections.

## 7. Design direction

Maintain the HENDRIX design system:

- Minimalist editorial aesthetic.
- Warm off-white and charcoal foundations.
- Restrained blue accent.
- Space Grotesk display typography.
- Inter body typography.
- JetBrains Mono technical labels.
- Light and dark themes.
- Generous whitespace.
- Subtle interactions.
- Responsive layouts.
- Reduced-motion support.

Photography should be the visual focus once original images are added.

## 8. Engineering requirements

- Reuse existing components and design tokens.
- Use semantic HTML.
- Support keyboard navigation.
- Ensure responsive layouts.
- Optimize images when supplied.
- Use accessible image descriptions.
- Avoid unnecessary dependencies.
- Preserve theme and navigation functionality.
- Add appropriate page metadata.

## 9. Scope restrictions

Only implement the photography experience.

Do not:
- Start the Journal phase.
- Start Playground or Garden.
- Add unrelated routes.
- Add stock or generated photographs.
- Invent photography content.
- Change the overall HENDRIX branding.

## 10. Verification

Run:
- npm.cmd run lint
- npx.cmd tsc --noEmit
- npm.cmd run build

Review:
- Mobile at 390px.
- Tablet at 768px.
- Desktop at 1440px.
- Light and dark themes.
- Keyboard accessibility.
- Navigation and links.
- Browser console where available.

Report browser testing limitations honestly.

## 11. Deliverables

Create:

PHASE-04-PHOTOGRAPHY-REPORT.md

Include:
1. Summary.
2. Files created and modified.
3. Photography page structure.
4. Gallery component architecture.
5. Photography data structure.
6. Empty-state implementation.
7. Responsive and accessibility review.
8. Testing results.
9. Outstanding issues.
10. Phase assessment.

Do not begin Phase 5.

Stop after Phase 4 and wait for review.