# Release verification

Verified December 4, 2026 (America/Los_Angeles).

- Live preview: https://mcbradd.github.io/bombwax/
- Repository: https://github.com/mcbradd/bombwax
- Source branch: `codex/bombwax-site`
- Publish branch: `gh-pages`, root directory; only the `site/` subtree is served.
- GitHub Pages deployment run: `47464134175`, succeeded. Pages API reports `built`.
- SHA-256 comparisons matched all 10 published HTML, CSS, JavaScript, image, icon, font and font-license files to local source.
- Browser checks: desktop 1440px, user viewport 1280px, phone 390px and short phone 375x667; no horizontal overflow at checked widths. Primary CTA fits in the tested short-phone viewport.
- Sample selector loads both original BombWax examples and correctly identifies them as different rings.
- FAQ expands and collapses using native details controls; open-state icon confirmed after correction.
- Live CTA opens the design brief. Selecting Pear and entering test notes produced the matching downloaded text file. No data is submitted.
- No browser JavaScript errors observed. `node --check site/app.js` passes. Local asset references, anchors and unique IDs validated.
- Impeccable detector run once; undersized metadata corrected to 12px. Remaining container-padding advisories were checked against real inner spacing in review.
- Independent finish review requested an FAQ glyph correction. Follow-up verdict: `ship`, limited to the scored fixes. Required captures validated after correcting one viewport capture.
- Both shipping raster files contain source provenance. Font license included.

## Outstanding business integration

Order-taking is incomplete. The original site's Order Now button had no observed action, and Shop and Contact pages were empty. This published preview provides a clearly labeled local design-brief download, not an order form. A confirmed checkout URL or functioning contact destination is required before orders can be accepted. No prices or delivery promises have been invented.
