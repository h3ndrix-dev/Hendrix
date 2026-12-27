# Engineering Guide

## Project inspection

Before coding, inspect:
- `package.json`
- `AGENTS.md`
- `app/` or `src/app/`
- global styles
- Tailwind configuration (if present)
- TypeScript and ESLint configuration
- existing assets and public directory

Do not assume the scaffold is identical to a tutorial.

## Architecture preferences

- Next.js App Router.
- TypeScript with strict settings where the scaffold supports it.
- Tailwind CSS if already configured.
- Server Components by default.
- Client Components only for stateful interactions.
- Use route-level metadata.
- Keep content in typed data files or MDX.
- Use `next/image` for local and remote images where appropriate; configure remote hosts only when needed.
- Use CSS variables for theme tokens.
- Avoid premature state-management libraries.

## Quality

- Semantic landmarks: header, nav, main, section, footer.
- One clear page-level heading.
- Descriptive link text and image alt text.
- Visible keyboard focus.
- No inaccessible color-only indicators.
- No layout overflow at mobile sizes.
- No console errors.
- No unused dependencies.
- No fake links (`href="#"`) or dead buttons.

## Performance

- Keep client JavaScript low.
- Optimize image dimensions and formats.
- Lazy-load below-the-fold media when appropriate.
- Avoid autoplaying large video backgrounds.
- Avoid unnecessary animation packages.
- Prefer static generation for content pages where practical.

## SEO and sharing

- Page-specific title and description.
- Open Graph metadata.
- Canonical domain only after domain ownership and deployment are confirmed.
- Favicon and social preview should use approved brand assets.
- Add sitemap and robots configuration when appropriate.

## Commands

Use scripts that actually exist in `package.json`. Common checks may include:
- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

If a script is absent, do not pretend it ran. Report that it is absent.
