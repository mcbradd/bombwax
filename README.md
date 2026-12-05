# BombWax

A standalone design-sheet landing page for BombWax, built with static HTML, CSS and JavaScript.

## Preview

Run `python -m http.server 4173 --directory site` from this repository, then open http://localhost:4173.

## Release

Only `site/` is published. Push source changes to the default branch, then use `git subtree push --prefix site origin gh-pages`. GitHub Pages serves the root of `gh-pages`. Do not publish repository-root strategy or review files.

## Order integration

The original site's Order Now button did not navigate, and its Shop and Contact pages were empty when inspected on December 4, 2026. The primary CTA therefore opens a local design-brief form. Downloading generates a text file on the visitor's device; it never sends data or creates an order. A verified checkout/contact destination is needed before order-taking can launch. Prices and lead times have deliberately not been invented.

## Assets

Original ring imagery belongs to BombWax and was sourced from its existing public website. See ASSETS.md for provenance. Barlow font files are self-hosted under the SIL Open Font License included in site/assets/FONT-LICENSE.txt.
