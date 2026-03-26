# Handoff Note — Round 2

## What Was Built This Round

Complete rebuild from scratch (output/v3 directory was empty). Addresses all Round 1 evaluator FAIL issues.

Files: `output/v3/index.html`, `output/v3/style.css`, `output/v3/app.js`

### Accessibility fixes (evaluator FAIL reasons):

1. **Alt text / ARIA for SVGs and icons** — All SVGs have `aria-hidden="true"` and `focusable="false"`. Architecture diagram has `role="img"` + `aria-label` describing the flow. All figures use `<figure>`/`<figcaption>`. Decorative icons have `aria-hidden`.

2. **Keyboard accessibility — FAQ accordion** — Full keyboard support: Enter/Space toggle open/close; ArrowDown/ArrowUp navigate between items; Home/End jump to first/last item. Each button has `aria-expanded` and `aria-controls` pointing to the answer region.

3. **Keyboard accessibility — theme toggle** — `aria-label` and `aria-pressed` updated on every theme change. Enter/Space keyboard handler added.

4. **Mobile TOC drawer** — `aria-expanded` on toggle button; Escape key closes drawer; overlay click closes drawer; focus moves to first link on open, returns to toggle on close.

5. **ARIA roles on interactive elements** — FAQ items: `role="list"` / `role="listitem"`. Scoring grid: `role="list"`. Failure grid: `role="list"` / `role="listitem"` with `aria-labelledby`. Data comparison: `role="region"` with `aria-label`. Tables: `<caption>`, `scope` on `<th>`.

6. **RWD overflow at very small screens** — `.scoring-grid` collapses to 1 column at 380px. `.data-comparison` collapses to 1 column at 640px. Architecture diagram reflows to vertical stack on mobile. Table wrappers use `overflow-x: auto` with `min-width` on table.

7. **Error handling for missing DOM elements** — Every DOM query in `app.js` is guarded with `if (!el) return` before use.

## Known Limitations

- External links (Anthropic blog, Claude docs, arXiv) use representative URLs from public knowledge — they may not point to the exact article pages.
- Cost/time figures in the phase table are estimates derived from the spec narrative.
- FAQ answers are synthesised from described concepts, not verbatim translations.
- No actual AI Q&A endpoint — FAQ is static accordion as per spec.

## Evaluator Focus Areas

1. **Keyboard navigation** — Tab through all interactive elements; Enter/Space/Arrow keys on FAQ; Escape on mobile TOC
2. **Screen reader semantics** — `aria-label` on architecture diagram, data comparison region, all tables
3. **Mobile overflow** — Test at 360px–380px width (scoring grid, data cards)
4. **Theme toggle** — Verify `aria-pressed` updates and localStorage persistence
5. **TOC scroll spy** — Scroll through sections, confirm highlight follows reading position
