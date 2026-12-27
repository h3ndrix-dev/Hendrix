# Prompt 07 — Final release review

Act as a strict senior reviewer. Do not start a redesign.

Review the complete HENDRIX project against `AGENTS.md`, `docs/PHASE_CHECKLIST.md`, and the product brief.

Inspect:
- All routes and navigation.
- Mobile/tablet/desktop responsiveness.
- Light and dark themes.
- Keyboard navigation and focus.
- Reduced-motion behavior.
- Image loading and alt text.
- Metadata and external links.
- Console errors and broken interactions.
- Unused dependencies and dead code.
- Content accuracy and any unapproved claims.

Run the available lint, type-check, and production build commands. Fix only clear defects within the approved scope. Do not invent missing content or silently make major design changes.

Return a release report with:
1. Checks run and exact results.
2. Defects fixed.
3. Remaining issues.
4. Content the owner must supply or verify.
5. Deployment steps for the current hosting target.
6. A final list of files changed in this review.
