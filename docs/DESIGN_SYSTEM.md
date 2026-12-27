# Design System

## Visual language

Minimalist editorial with a creative-technology feel. The interface should feel composed, not like a generic SaaS landing page.

## Foundations

Create central design tokens for:
- Background / surface / elevated surface
- Main text / muted text
- Border
- Accent and accent-hover
- Focus ring
- Spacing scale
- Content max-width
- Reading width
- Border radius
- Shadows (use sparingly)

Suggested direction, not mandatory final values:
- Light: warm paper-like background, near-black text, cool restrained blue accent.
- Dark: deep charcoal background, warm-white text, slightly brighter blue accent.
- Use sufficient contrast in both themes.

## Typography

- Display/headings: Space Grotesk or a close system fallback.
- Body: Inter or a close system fallback.
- Technical metadata: JetBrains Mono or monospace fallback.
- Use a small, consistent type scale.
- Avoid very long lines; constrain article text width.

## Layout

- Use a consistent page container and spacing rhythm.
- Desktop: editorial grid with clear alignment.
- Mobile: single-column flow, no horizontal overflow.
- Use whitespace to separate sections rather than heavy card borders.
- Keep image aspect ratios intentional and use `object-fit` appropriately.

## Components to consider

- SiteHeader
- MobileNavigation
- ThemeToggle
- SiteFooter
- SectionHeading
- Eyebrow / Metadata
- ProjectPreview
- ProjectCard (only if useful)
- PhotoGrid
- PhotoLightbox
- JournalEntryPreview
- SocialLink
- Button / TextLink

## Interaction

- Provide hover, active, focus-visible, disabled, and loading states where relevant.
- All interactive controls must work with keyboard.
- Theme choice should persist only if implemented with a reliable, privacy-conscious approach.
- Lightbox must trap or manage focus appropriately, close on Escape, and return focus to its trigger.
- Avoid motion that distracts from content.
- Honor `prefers-reduced-motion`.

## Responsive checkpoints

At minimum inspect:
- 360–390px mobile
- 768px tablet
- 1280–1440px desktop

Do not design only for the desktop screenshot.
