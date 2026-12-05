---
name: BombWax
description: A jeweler's design sheet for custom ring design.
colors:
  paper: "#f5f7fa"
  white: "#fff"
  ink: "#172a43"
  muted: "#4f6077"
  rule: "#ccd5e0"
  blue: "#1747d1"
  blue-dark: "#10349d"
  blue-paper: "#e8effa"
  sheet-rule: "#bac9df"
  annotation-ink: "#405777"
  field-rule: "#899ab3"
typography:
  display:
    fontFamily: "Barlow, sans-serif"
    fontSize: "clamp(56px, 5.6vw, 82px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Barlow, sans-serif"
    fontSize: "clamp(36px, 4vw, 58px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Barlow, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, sans-serif"
    fontSize: "16px"
    fontWeight: 600
rounded:
  square: "0"
spacing:
  gutter: "clamp(24px, 5vw, 80px)"
  mobile-gutter: "22px"
  narrow-gutter: "16px"
  section-gap: "48px"
  field-gap: "22px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.square}"
    padding: "17px 23px"
  button-primary-hover:
    backgroundColor: "{colors.blue-dark}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "12px 14px"
  sample-panel:
    backgroundColor: "{colors.blue-paper}"
    textColor: "{colors.ink}"
    padding: "17px 20px 0"
  sample-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
---

# Design System: BombWax

## Overview

**Creative North Star: "A jeweler's design sheet"**

A jeweler's design sheet gives real ring work room to explain the service. Cool drafting paper, deep blue ink, cobalt actions and fine rules make the page precise and approachable.

Self-hosted Barlow, square edges and restrained geometry keep the presentation direct. The ring images are evidence of design work; the interface does not simulate a 3D editor.

**Key Characteristics:**
- Cool paper and cobalt action fields.
- Real ring imagery with concise captions.
- Flat, ruled sections and square controls.

## Colors

Cobalt leads the actions while cool paper and blue ink carry long reading.

### Primary
- **Cobalt / blue:** primary buttons, heading emphasis, step numbers and the full-width explanatory field. Blue-dark is its hover state.

### Neutral
- **Drafting paper / paper:** page background.
- **White:** controls and reversed text.
- **Blue ink / ink:** primary reading and selected sample controls.
- **Muted ink / muted:** secondary explanation and hints.
- **Rule:** section dividers; sheet-rule strengthens sample and form boundaries.
- **Blue paper:** sample and brief surfaces.
- **Annotation ink:** sample annotations and metadata.
- **Field rule:** input boundaries.

**The Cobalt Action Rule.** Use cobalt for actions and deliberate emphasis; preserve dark ink for sustained reading.

## Typography

Barlow is self-hosted in regular (400), semibold (600) and bold (700), each using font-display swap and sans-serif fallback. Frontmatter records the reused desktop hierarchy. Body paragraphs are capped at 65ch. Headlines use balanced wrapping; the wordmark uses bold rather than a separate display face.

At mobile widths the hero heading is 48px with line-height 1; narrow phones use 43px, and the short-phone rule takes precedence at 42px. Supporting hero copy falls from 21px to 17px. Final mobile overrides keep sample metadata and annotations at 12px. Functional sheet metadata is part of the sample figure, not a reusable heading eyebrow pattern.

## Layout

The centered container caps at 1280px and subtracts two adaptive gutters. Desktop hero columns are 1fr / 1.05fr with a 6% gap; the sample spans both text rows. Repeated explanation sections use paired columns and 9% gaps. Process steps use three columns with 48px gaps; FAQ uses 1fr / 1.2fr.

At 1500px and above, the hero gap becomes 9% and sample stage 430px. At 1000px and below, the gap becomes 4%, stage 370px and FAQ becomes one column. At 700px and below, gutters are 22px, main sections and process stack, secondary header links hide, and the hero reads heading, sample, action. The sample stage is 230px; buttons remain full-width in the hero. Deliverables become aligned label/value rows. At 360px and below gutters become 16px. At widths up to 700px and heights up to 740px, the header reduces to 68px, sample stage to 150px and hero spacing tightens.

**The Sample Clarity Rule.** Keep the sample and its explanatory caption together as layouts stack.

## Elevation & Depth

No box shadows are used. Tonal backgrounds, single-pixel borders and whitespace separate surfaces. Image detail supplies depth; interface panels remain flat. Button background transitions last 0.2s; anchor movement is smooth. Reduced-motion preference disables transitions and uses immediate scrolling.

## Shapes

Controls and panels have square corners. Fine horizontal rules organize sections. Inline SVG supplies arrows and brand accents; FAQ indicators are two CSS strokes that become one when open. Avoid substituting font glyphs for these controls.

## Components

- **Navigation:** desktop inline links and a blue text CTA; secondary links hide on mobile while the start link remains. Hover underlines identify links.
- **Primary action:** cobalt rectangular button, white semibold text, inline SVG, 58px desktop minimum height. Mobile hero action is at least 54px. Hover darkens the field.
- **Sample panel:** real model image on pale blue paper, annotations, caption and two pressed-state buttons. JavaScript reveals controls, decodes a replacement image before updating it, and ignores stale selections. Each example changes image, alt text and caption; the rendered example hides model annotations. Failures update the polite live caption. These are different ring designs, not a rotatable model.
- **Fields and brief:** native select and vertically resizable textarea with visible labels, square white surfaces and blue caret. Notes are optional and capped at 3000 characters. Submit creates a local text download; success and failure appear in a status region. No data is sent and no order is placed. The no-script message offers printing.
- **FAQ:** native details/summary supports keyboard activation and independent expansion. A CSS plus becomes a minus when open; answer text is muted. The indicator is drawn from geometry, not a typographic glyph.
- **Accessibility:** skip link appears on focus. Interactive elements have a 3px cobalt focus outline with 5px offset; links on cobalt use white focus outlines. Navigation, main content, sections and sample controls have semantic labels. Decorative SVG and sample annotations are hidden from assistive technology; meaningful ring images have descriptive alt text. Selection uses aria-pressed and captions use aria-live. Keep these behaviors when reusing components.

## Do's and Don'ts

### Do:
- Do preserve real sample imagery and accurate captions.
- Do pair every field with a visible label and preserve keyboard focus.
- Do keep the local brief disclosure next to the form and in download feedback.

### Don't:
- Don't represent different ring examples as views of one model.
- Don't imply the brief download places an order or contacts BombWax.
- Don't replace the selected design-sheet world with lifestyle imagery that delays the offer.
