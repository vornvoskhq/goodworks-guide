# Lovable Design Strengths to Preserve

**Status:** Design principles for continuing the Goodworks public demo  
**Updated:** 2026-11-29  
**Related:** [Public site and product alignment](PUBLIC_SITE_PRODUCT_ALIGNMENT.md)

## Purpose

The first Lovable draft established a promising public identity for Goodworks. Future changes should improve product accuracy while keeping the qualities that make the site feel approachable and saleable to people who want to do useful work in their communities.

The site is a demo, not the actual Cards or OrgApp experience. It should make the service easy to imagine without exposing internal workflow machinery or turning the public site into an operations dashboard.

Its public purpose is to attract and invite people into the possibility that their idea can become useful community work. Technical research should make the story dependable, but visitors should encounter the benefit in language they already use. The site should leave someone thinking, “I can see how to begin,” rather than “I need to understand all the forms before I start.”

## What the first draft does well

### Human, benefit-led language

The strongest messages focus on a visitor’s purpose and time: “Do more good, with less paperwork,” “What good do you hope to do?” and “Your calling deserves a steady foundation.” This tone feels encouraging and practical without leading with statutes, filing jargon, or technical AI terminology.

Keep the emotional center on helping people carry out meaningful community work. Mention legal structures and official forms when explaining what Goodworks helps prepare, not as the visitor’s identity.

Treat state coverage, form inventories, data lineage, and workflow rules as supporting evidence for the experience. They should shape the simulated journey and make its examples credible; they should not become the homepage’s main story or lead the visitor through internal product taxonomy.

### Warm, inclusive visual identity

The sky colors, soft clouds, sunrise accents, rounded surfaces, and serif display headings create a hopeful, calm impression. The theme suggests care and optimism without using overtly religious symbols, so it can welcome both faith-based and secular groups.

Preserve that balance. Do not add explicit spiritual branding or remove the gentle, hopeful quality in an effort to make the site look more like compliance software.

### Clear marketing structure

The landing page gives a visitor a clear path: understand the promise, see key capabilities, learn how the service works, inspect answer traceability, and start a free tour or view plans. Keeping the tour and pricing as distinct routes lets the homepage stay focused.

### A guided, low-pressure demo

The tour uses one question or decision at a time, visible progress, Back and Continue controls, and a completion summary. This is a good way to demonstrate how a small amount of information can lead to useful suggestions without overwhelming the visitor.

Prewritten suggestions also fit the public demo: they avoid live model costs and keep the experience predictable. Keep the simulated status clear so visitors do not mistake examples for personalized or live results.

### Visible explanation of suggestions

The suggestion panels and source chips help show that a proposed answer comes from earlier information. The homepage’s field example communicates traceability simply. Preserve this visual explanation, but use a coherent sample case and supported state instead of unsupported examples.

### Responsive implementation intent

The code uses responsive layout classes such as `sm:` and `md:` breakpoints, flexible grids, bounded content widths, and mobile-friendly spacing. The guided tour constrains its card width and lays out choices responsively. The stylesheet also disables decorative and card-entry animations when `prefers-reduced-motion: reduce` is enabled.

These are good implementation choices. They show responsive and motion-accessibility intent; they do **not** by themselves prove correct rendering in every browser or device. Preserve the responsive layout and reduced-motion behavior, and verify the rendered pages at narrow, medium, and wide sizes when visual QA is performed.

### Useful separation in the source

The first draft keeps brand and plan copy in `src/lib/site.ts`, static tour examples in `src/lib/tour-data.ts`, page content in `src/routes/`, and shared public components in `src/components/site/`. This makes it possible to correct copy and demo data without replacing the visual system or rebuilding the page structure.

## Design principles for future changes

1. **Keep the tone warm and direct.** Prefer familiar words, concrete benefits, and short explanations. Avoid legal or engineering language unless the visitor needs it to understand a choice.
2. **Invite before explaining.** Help the visitor feel that their idea is worth exploring and that the next step is manageable. Let technical detail support confidence after the invitation.
3. **Lead with purpose, then explain the process.** The visitor begins with an idea and a community need; the legal entity is one possible way to organize that work.
4. **Keep the site welcoming across belief backgrounds.** Use subtle nature and light motifs. Do not make religious affiliation appear necessary to use or benefit from the service.
5. **Preserve the card-tour rhythm.** One main decision per card, concise supporting text, visible progress, clear back/continue controls, and a useful ending.
6. **Keep the demo visibly simulated.** Prewritten results are acceptable; presenting them as live AI analysis or data from the visitor is not.
7. **Preserve the visual language.** Retain the sky/dawn palette, cloud shapes, typography contrast, soft depth, rounded cards, and restrained transitions unless a specific usability issue requires a targeted change.
8. **Respect motion and responsive behavior.** Keep reduced-motion handling and responsive breakpoints when changing card animation, layout, navigation, or content length.
9. **Keep marketing separate from internal tools.** Do not expose trace tables, workflow IDs, database details, or implementation language in the public demo.
10. **Improve accuracy with targeted edits.** Correct unsupported state choices, examples, and product claims in the content/data layer before changing shared visual components.
11. **Make accuracy part of the design.** A clear “sample walkthrough” label, a checked date for real opportunity examples, and honest descriptions of what the user must review and submit increase trust without making the site feel technical.

## Visual/content review before accepting an improvement

- Does the change retain a warm, hopeful, inclusive impression?
- Does it invite the visitor into a manageable next step before introducing technical detail?
- Can a visitor understand the message without knowing nonprofit or software terminology?
- Does the demo still feel guided and manageable rather than like a long application form?
- Are simulated suggestions distinguished from user answers and live sources?
- Does the page remain readable and navigable on narrow and wide screens?
- Does reduced-motion mode still work after animation changes?
- Has a content correction been made without unnecessarily replacing the established visual system?

## Evidence and limits

These observations come from the source in `src/routes/index.tsx`, `src/routes/tour.tsx`, `src/routes/pricing.tsx`, `src/lib/site.ts`, `src/lib/tour-data.ts`, `src/components/site/SiteChrome.tsx`, `src/components/site/PricingCards.tsx`, and `src/styles.css`.

Responsive breakpoints, semantic controls, a `prefers-reduced-motion` rule, and responsive content structures are present in the code. No browser/device visual test was performed while writing this document, so cross-browser fit remains an item for visual review rather than a verified claim.

