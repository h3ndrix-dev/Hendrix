# Phase 02 — HENDRIX Homepage

You are working on the HENDRIX personal website.

Before making changes:
- Read `AGENTS.md`.
- Read `docs/PRODUCT_BRIEF.md`.
- Read `docs/INFORMATION_ARCHITECTURE.md`.
- Read `docs/DESIGN_SYSTEM.md`.
- Read `docs/CONTENT_GUIDE.md`.
- Review the existing application structure and Phase 1 implementation.

## Objective

Build the actual HENDRIX homepage using the existing project foundation.

HENDRIX is a personal digital space belonging to Testimony Moronkola. It brings together software engineering, technology, photography, writing, experiments and personal interests.

The overall identity should feel like a minimalist editorial publication created by a creative technologist — not a generic developer portfolio.

## Design direction

- Minimalist editorial layout.
- Warm off-white and charcoal foundations.
- Restrained blue accent.
- Space Grotesk for display typography.
- Inter for body text.
- JetBrains Mono for technical labels.
- Responsive across mobile, tablet and desktop.
- Support the existing light and dark themes.
- Strong typography, whitespace and visual hierarchy.
- Subtle interactions and animations.
- Respect reduced-motion preferences.

Do not redesign the existing design system.

## Homepage sections

### 1. Hero
Create a distinctive editorial introduction.

Brand: HENDRIX

Tagline:
"A mind exploring technology, creativity and everything in between."

Use typography-led composition. Do not make the hero portrait-dependent.

Include clear navigation toward projects and photography.

### 2. About preview
Introduce Testimony as a Software Engineering student interested in technology, building useful digital products, photography and creative exploration.

Keep the writing natural and concise.

Include a link to the About page, even if that page is not implemented yet only if the project architecture supports a clearly intentional future route. Do not create fake interactive destinations.

### 3. Featured projects
Feature these projects:

- NairaSense
  Live URL: https://h3ndrix-dev.github.io/Naira-Sense/

- Crowd Campus
  A Solana-based platform where students and developers showcase projects for potential funding, while investors assess and vote or bid on projects.

- Fusion AI Tutor
  An educational AI tutor concept intended to help FUT Minna students learn through course materials and AI assistance. Do not present it as a completed or publicly launched product.

Use accurate descriptions. Do not invent technologies, metrics, features or outcomes.

### 4. Photography preview
Create a visual section introducing Hendrix Photos.

Use existing project images if available. If there are no suitable images, create an elegant placeholder layout that can be populated later.

Do not use random external photographs or invented personal photographs.

### 5. Journal preview
Introduce a space for thoughts, observations, learning notes and creative writing.

Do not invent published articles. Use an appropriate empty state if there is no content.

### 6. Currently exploring
Create a compact editorial section for interests such as software engineering, artificial intelligence, cybersecurity, photography and creative technology.

Present these as interests, not claims of professional expertise.

### 7. Contact
Create a clear contact section.

Use only verified contact information already available in the project. Do not invent email addresses or social media accounts.

### 8. Footer
Include the HENDRIX identity, relevant navigation and verified social links where available.

## Engineering requirements

- Use the existing framework and project architecture.
- Reuse existing components and design tokens.
- Keep components modular and maintainable.
- Use semantic HTML.
- Ensure keyboard accessibility.
- Maintain responsive layouts.
- Preserve the working theme toggle and mobile navigation.
- Avoid unnecessary dependencies.
- Optimize images and avoid layout shifts.
- Add appropriate homepage metadata.
- Do not introduce broken links or non-functional buttons.

## Scope restrictions

This phase is for the homepage only.

Do not build:
- About page
- Projects listing or detail pages
- Photography gallery
- Journal pages
- Playground
- Garden
- Contact page

Do not implement future routes simply to make navigation appear functional.

## Verification

After implementation:

1. Run lint.
2. Run TypeScript checks.
3. Run the production build.
4. Review responsive behavior at 390px, 768px and 1440px.
5. Check both light and dark themes.
6. Check keyboard navigation and focus visibility.
7. Check for broken links and console errors where browser testing is available.

Report any browser testing limitations honestly.

## Deliverables

At completion, provide:

1. Summary of the homepage implemented.
2. List of files created or modified.
3. Description of each homepage section.
4. Responsive and accessibility review.
5. Actual testing results.
6. Outstanding issues.
7. A Markdown report named `PHASE-02-HOMEPAGE-REPORT.md`.

Do not begin Phase 3.

Stop after completing Phase 2 and wait for review.