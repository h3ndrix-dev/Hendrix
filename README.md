# HENDRIX — Codex Instruction Pack

This pack gives Codex the product context, design direction, engineering rules, and phased prompts for building the HENDRIX personal website.

## Install into your project

1. Download and extract this folder.
2. Copy **the contents** of `HENDRIX-Codex-Instructions` into the root of your Next.js project (the same folder as `package.json`).
3. Keep the `AGENTS.md`, `docs/`, and `prompts/` paths exactly as shown.
4. Open PowerShell in the project root and start Codex:

```powershell
codex
```

5. Begin with `prompts/00-project-audit.md`. Do not ask Codex to build the entire site in one prompt.

## Recommended build sequence

1. `00-project-audit.md` — inspect the initialized repository.
2. `01-foundation.md` — establish the app shell, tokens, typography, and responsive foundations.
3. `02-homepage.md` — build the homepage.
4. `03-about-and-projects.md` — build About and project case studies.
5. `04-photography.md` — build the photography gallery and lightbox.
6. `05-journal-and-garden.md` — add MDX-powered writing and experiments.
7. `06-contact-and-polish.md` — contact, accessibility, SEO, performance, and final polish.
8. `07-release-review.md` — run checks and prepare deployment.

After each phase, inspect the changes in the browser, review the diff, and commit a working checkpoint before moving on.

## Important

- Codex should inspect the current repository before changing it.
- Do not paste all prompts at once. Use one phase prompt at a time.
- Replace placeholders with verified details and real photography before launch.
- Never publish private credentials, API keys, personal contact details, or unapproved photographs.
