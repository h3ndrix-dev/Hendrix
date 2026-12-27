# Prompt 04 — Photography experience

Read `AGENTS.md` and the design/content guides.

Build `/photography` as a refined photography gallery for the owner's original work.

Requirements:
- Create a simple, typed photo data structure with fields such as src, alt, caption, category, and optional date.
- Use clearly labelled placeholders until the owner supplies real image files.
- Design a responsive image grid with intentional aspect ratios.
- Add category filtering only if it remains useful and accessible.
- Implement an accessible lightbox with previous/next, close button, Escape handling, focus management, and keyboard support.
- Prevent background scrolling while the lightbox is open if appropriate.
- Do not invent captions, locations, or dates.
- Do not expose GPS metadata.
- Optimize image loading and avoid shipping oversized images unnecessarily.

If no real photos are available, complete the interaction with a small number of obvious placeholders and document exactly how the owner should add images. Run checks and stop for review.
