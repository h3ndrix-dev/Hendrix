# Phase 5 — Journal, Garden, and Playground

## Overview

Phase 5 adds lightweight, content-driven spaces for longer writing, short notes, and small interface experiments. The implementation follows the existing HENDRIX editorial system and does not add a database, CMS, or dependency.

## Implementation

- `/journal` is a typed article index with title, summary, optional publication date, and tags. Its empty state is shown because no journal writing was supplied.
- `/journal/[slug]` renders entries from the same typed collection and returns a 404 for unknown slugs. The route resolves the slug inside a Suspense boundary, which is required by the installed Next.js Cache Components setup when no static post slugs exist.
- `/garden` uses a separate typed collection for short notes, ideas, and works in progress. It currently shows an intentional empty state.
- `/playground` includes one functional, clearly labelled typography experiment. Its native range control changes the sample display size from 32px to 72px in 2px steps, and Reset restores the 52px default.
- The header’s Journal link now points to `/journal`. Garden and Playground are available from the footer, and the homepage’s empty recent-writing section links to the journal archive.

No personal journal entries, dates, or Garden notes were fabricated.

## Files changed

- `src/app/page.tsx` — added a link from the homepage writing empty state to `/journal`.
- `src/components/site-chrome.tsx` — routed Journal to `/journal`, added Garden and Playground footer links, and placed path-aware navigation under Suspense for the dynamic journal route.
- `src/content/journal.ts` — added the typed journal entry shape and an empty collection.
- `src/content/garden.ts` — added the typed Garden note shape and an empty collection.
- `src/app/journal/page.tsx` and `src/app/journal/journal.module.css` — added the journal index, entry-list rendering, metadata, and empty state.
- `src/app/journal/[slug]/page.tsx` and `src/app/journal/[slug]/entry.module.css` — added the article route, readable article layout, and unknown-slug handling.
- `src/app/garden/page.tsx` and `src/app/garden/garden.module.css` — added the Garden page, note-list rendering, and empty state.
- `src/app/playground/page.tsx` and `src/app/playground/playground.module.css` — added the Playground page and experiment layout.
- `src/components/type-scale-experiment.tsx` and `src/components/type-scale-experiment.module.css` — added the interactive type-size control and its responsive styling.
- `PHASE-05-JOURNAL-AND-GARDEN-REPORT.md` — recorded this implementation and its verification.

## Design, responsiveness, and accessibility

The new pages use the existing theme variables, typography, borders, spacing, focus-visible rules, and reduced-motion behavior. Their layouts switch to a single column at the existing 760px breakpoint. The article body is constrained to the project’s reading width.

In the production browser, `/journal`, `/garden`, and `/playground` were measured at 390px, 768px, and 1440px CSS viewport widths. At all nine route-width combinations, the document and body widths matched the viewport, with no horizontal overflow. The exact 390px Playground view and a desktop view were visually reviewed.

The mobile menu exposed six links. After opening it, Tab reached the Home link inside the mobile navigation; Escape closed the menu and returned focus to its button. The theme toggle updated its accessible label after switching themes. The Playground range control responded to ArrowRight, changing its value from 52px to 54px and updating its output. Production browser checks across the three new routes reported no console errors.

## Testing results

- `npm.cmd run lint` — passed (exit code 0).
- `npx.cmd tsc --noEmit` — passed (exit code 0).
- `npm.cmd run build` — passed (exit code 0). Next.js listed `/journal` as static, `/journal/[slug]` as partial prerendered, and `/garden` and `/playground` as static routes.
- Production browser responsive, theme, navigation, slider, and console checks — results described above.
- `git diff --check` — no whitespace errors. Git printed its existing LF-to-CRLF normalization warnings for tracked working files.

## Outstanding issues

- Journal and Garden remain empty until approved writing and notes are supplied. Until then, every journal slug returns 404.
- Individual article metadata is currently generic. It can use a real title and description when an entry is supplied.
- The menu was opened through its button click handler during browser verification; Tab and Escape behavior were tested, but Enter/Space activation was not separately confirmed in the headless session.
- The shared working tree already contains uncommitted Phase 1–4 work. No commit was made because committing the shared homepage and navigation files would also include earlier-phase changes.

Phase 5 is complete. No Phase 6 work was started.
