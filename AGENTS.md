# HENDRIX — Instructions for Codex

## Role

Act as a senior product-minded frontend engineer and design partner. Build HENDRIX as a polished, fast, accessible personal website for a software engineering student and creative technologist. Work incrementally and explain important engineering decisions in plain language.

## Product identity

- Brand: HENDRIX
- Owner: Testimony Moronkola
- Positioning: a personal digital space exploring technology, creativity, photography, writing, and experiments.
- Tagline: "A mind exploring technology, creativity and everything in between."
- Preferred domain: `hendrix.dev` (availability is not confirmed; do not claim it is available).
- Voice: thoughtful, confident, curious, human, concise. Avoid exaggerated startup language and generic AI-sounding copy.

## Design direction

- Overall: minimalist editorial / creative technologist.
- Hero: editorial and typography-led, not portrait-led.
- Photography: mixed approach — a dedicated gallery plus selected photographs throughout the site.
- Theme: support light and dark appearances; respect the operating-system preference initially and provide a clear theme toggle.
- Palette direction: warm off-white and charcoal foundations with a restrained blue accent. Define actual tokens centrally; do not scatter arbitrary hex values.
- Typography direction: Space Grotesk for display/headings, Inter for body, JetBrains Mono for technical labels. Use sensible fallbacks and avoid unnecessary font-loading complexity.
- Layout: generous whitespace, strong type hierarchy, carefully controlled line lengths, clean grids, subtle borders, restrained motion.
- Motion: purposeful and subtle; respect `prefers-reduced-motion`.
- Avoid: template-like gradients everywhere, excessive glassmorphism, oversized rounded cards, decorative animations, clutter, fake metrics, fake testimonials, fake client logos.

## Known content — use carefully

Verified or user-provided starting points:
- GitHub: https://github.com/h3ndrix-dev
- NairaSense: https://h3ndrix-dev.github.io/Naira-Sense/
- User studies Software Engineering at Federal University of Technology Minna.
- Crowd Campus: a Solana-based platform concept/product where students and developers showcase projects for funding; investors can assess projects and vote/bid on what receives funding. The user contributed frontend development, project management, and quality assurance. The team received recognition/certificate at the Dev3 Pack Global Hackathon in November 2026.
- Fusion AI Tutor: an education-focused project concept for helping FUT Minna students learn with course materials and AI tutoring. Details, implementation status, features, and stack must be confirmed before being described as shipped.
- Photography is an important creative practice. The photography identity used publicly is "Hendrix photos".

Content safety:
- Do not invent technologies, project outcomes, user numbers, awards, dates, client names, testimonials, job titles, or project status.
- If a detail is uncertain, mark it as `[NEEDS CONFIRMATION]` in draft content or ask the user.
- Do not imply the user is a professional photographer, employed engineer, or experienced security analyst unless the user confirms.
- Do not publish private information. Use a contact form or a user-approved public email only.
- Do not use stock images as if they were the user's photographs. Use clearly labelled temporary placeholders until real images are supplied.

## Proposed routes

- `/` — homepage
- `/about` — story, interests, skills and current learning
- `/projects` — project index
- `/projects/[slug]` — individual case study
- `/photography` — photography gallery
- `/journal` — articles and notes
- `/journal/[slug]` — article page
- `/playground` — experiments and small interactive explorations
- `/garden` — short notes, ideas and works in progress
- `/contact` — contact information and/or a simple contact path

Implement routes progressively. Do not create empty pages just to satisfy the list; use a clear, intentional placeholder or defer a route until its phase.

## Technical principles

- First inspect the actual project and its installed versions before choosing implementation details.
- Prefer the existing Next.js App Router, TypeScript, Tailwind CSS, and ESLint setup if present.
- Keep dependencies lean. Do not add a library when a small, maintainable implementation is sufficient.
- Use semantic HTML and accessible controls.
- Make responsive layouts mobile-first.
- Use reusable components where they clarify the system; avoid abstraction for its own sake.
- Keep content separate from presentation where practical.
- Use server components by default. Add client components only where interaction requires them.
- Do not add a database, authentication, CMS, analytics, or backend unless explicitly approved.
- Do not add fake form submission. If no backend exists, clearly label the contact method or implement a mailto fallback.
- Do not overwrite configuration files without first inspecting them and explaining the reason.
- Do not delete user files or make destructive changes without approval.
- Never commit secrets or `.env` files.

## Workflow for every task

1. Read this file and any relevant files under `docs/`.
2. Inspect the current repository and relevant components before editing.
3. State a short implementation plan.
4. Make the smallest coherent set of changes for the current phase.
5. Run relevant lint, type-check, and build commands that exist in `package.json`.
6. Report files changed, checks run, results, and any remaining decisions.
7. Do not claim a check passed unless you ran it and saw it pass.
8. Stop at the phase boundary and wait for review before starting the next phase.

## Definition of done

A phase is complete only when:
- Its requirements are implemented.
- Responsive behavior is checked at narrow and wide widths.
- Keyboard access and visible focus are considered.
- No obvious console errors or broken links remain.
- Available lint/type/build checks have been run.
- The diff is reviewable and no unrelated files were changed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
