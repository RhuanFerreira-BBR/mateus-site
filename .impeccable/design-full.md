---
name: Mateus Szczepanski — Consular Wayfinding
description: Architectural civic wayfinding system for trilingual (PT-BR, EN, RU) Brazilian legal advisory under OAB Provimento 205/2021.
colors:
  terracotta: "#b8432e"
  terracotta-hover: "#9a3523"
  terracotta-ink: "#9c3523"
  terracotta-soft: "#f09988"
  petrol: "#264653"
  slate-ink: "#141a21"
  slate-elevated: "#1b232c"
  slate-line: "#2a3642"
  slate-muted: "#b8c5ce"
  plaster: "#f2f0eb"
  plaster-alt: "#e9e5dc"
  folio: "#ffffff"
  ink-muted: "#3d4954"
  limestone: "#d4cfc5"
typography:
  display:
    fontFamily: "Brygada 1918, Georgia, Times New Roman, serif"
    fontSize: "3.4rem"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Brygada 1918, Georgia, Times New Roman, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Brygada 1918, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Golos Text, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section-sm: "56px"
  section-md: "64px"
  section-lg: "96px"
  header-h: "72px"
  container-max: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.folio}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-hover}"
    textColor: "{colors.folio}"
  button-secondary:
    backgroundColor: "{colors.slate-ink}"
    textColor: "{colors.plaster}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.plaster}"
  button-outline-light:
    backgroundColor: "{colors.plaster}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-outline-dark:
    backgroundColor: "{colors.slate-ink}"
    textColor: "{colors.plaster}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  router-folio:
    backgroundColor: "{colors.folio}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  router-tile-default:
    backgroundColor: "{colors.plaster}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.none}"
    padding: "12px"
  router-tile-active:
    backgroundColor: "{colors.slate-ink}"
    textColor: "{colors.plaster}"
    rounded: "{rounded.none}"
    padding: "12px"
  input-dark:
    backgroundColor: "{colors.slate-elevated}"
    textColor: "{colors.folio}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  input-light:
    backgroundColor: "{colors.folio}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  header-bar:
    backgroundColor: "{colors.slate-ink}"
    textColor: "{colors.plaster}"
    height: "72px"
  channel-row:
    backgroundColor: "{colors.slate-elevated}"
    textColor: "{colors.folio}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
---

# Design System: Mateus Szczepanski — Consular Wayfinding

## Overview

**Creative North Star: "Consular Wayfinding"**

Consular Wayfinding translates cross-border Brazilian legal bureaucracy into a calm, architectural civic service desk. Rather than relying on the dark-navy-and-gold courthouse cliché or sterile rounded SaaS templates, the system grounds every page in tactile civic materials: deep architectural slate for institutional authority and navigation rails, matte ceramic plaster for reading bands, crisp white folios for structured legal intake and Answer-First briefs, petrol-slate for procedural metadata, and signal terracotta reserved strictly for active track markers and primary conversion actions.

Every structural choice serves trilingual legibility (Portuguese, English, and Russian with full native Cyrillic parity) and strict adherence to the Brazilian Bar Association ethical code (OAB Provimento 205/2021). Hierarchy is earned through measured display serif scale, tabular monospace matter indexing (`01`–`06`), and 1px hairline grids rather than decorative gradients, glassmorphism, or sales-urgency chrome.

**Key Characteristics:**
- **Architectural materiality:** Deep Slate Ink (`#141a21`), matte Ceramic Plaster (`#f2f0eb`), and crisp White Folio (`#ffffff`) bands separated by 1px Limestone and Slate hairlines.
- **Native Latin + Cyrillic editorial stack:** Brygada 1918 for authoritative display headings, Golos Text for neutral UI/body clarity, and JetBrains Mono for tabular OAB credentials and numbered practice codes.
- **Zero-radius geometric discipline:** Sharp `0px` corners across buttons, folios, inputs, and ledger cells evoke bound legal dossiers and civic wayfinding signage.
- **Functional terracotta signal:** Terracotta is tuned per surface polarity (`#b8432e` fill, `#9c3523` on light, `#f09988` on dark) so every action and track marker meets WCAG 2.2 AA contrast.
- **OAB-compliant calm conversion:** Immediate matter routing and direct Telegram, Instagram, and structured triage intake without hype, countdowns, or unverified claims.

## Colors

The palette pairs restrained mineral neutrals with two disciplined functional accents—Signal Terracotta for conversion and active state, and Petrol Slate for structural legal taxonomy—explicitly calibrated for both light plaster and dark slate bands.

### Primary
- **Signal Terracotta** (`terracotta`): Primary conversion button fills, the 2px civic border anchoring the sticky header and footer, active navigation underline, keyboard `:focus-visible` outlines, text `::selection`, form caret, and checkbox accent.
- **Terracotta Hover** (`terracotta-hover`): Deepened hover state for primary conversion buttons and underlined terracotta editorial links on light surfaces.
- **Terracotta Ink** (`terracotta-ink`): Contrast-darkened terracotta reserved exclusively for text and numbered matter codes (`01`–`06`) rendered over light Ceramic Plaster or White Folio surfaces.
- **Terracotta Soft** (`terracotta-soft`): Luminous light terracotta reserved exclusively for mono codes, portrait captions, process step indexes, OAB footer credentials, and channel icons rendered over dark Slate Ink or Slate Elevated surfaces.

### Secondary
- **Petrol Slate** (`petrol`): Procedural and taxonomic metadata on light surfaces—practice scope tags, breadcrumbs, light-theme form labels, the 3px top accent rule on documentary folios, secondary slate-button hover fills, and custom scrollbar thumbs.

### Neutral
- **Slate Ink** (`slate-ink`): Primary text on light grounds; full-bleed background for the 72px civic top bar, hero portrait anchor rail, process and triage dark bands, scope table header, footer, active Matter Router track tile, and secondary dark buttons.
- **Slate Elevated** (`slate-elevated`): Stepped dark surface layered inside Slate Ink for the attorney credential plate, direct Telegram/Instagram channel rows, active-track subbar, mobile navigation drawer, ethical notice boxes, and dark-theme triage inputs.
- **Slate Line** (`slate-line`): 1px architectural hairline borders and structural dividers inside dark Slate bands.
- **Slate Muted** (`slate-muted`): Secondary body copy, inactive navigation links, mono captions, and field labels on dark Slate surfaces.
- **Ceramic Plaster** (`plaster`): Primary warm-neutral page ground for hero left column, commitment band, FAQ bands, and high-contrast light ink on dark Slate backgrounds.
- **Ceramic Plaster Recessed** (`plaster-alt`): Slightly deeper plaster neutral used for the scrollbar track and subtle recessed tonal backing.
- **White Folio** (`folio`): Crisp documentary surface for interactive folios (Matter Router, Answer-First service block, light Triage Form), the Practice Directory ledger band, scope tables, and primary white button/heading ink on dark grounds.
- **Ink Muted** (`ink-muted`): Secondary reading copy, service summaries, legal notices, and lead paragraphs on Ceramic Plaster and White Folio surfaces.
- **Limestone Hairline** (`limestone`): 1px structural borders, ledger column/row dividers, FAQ rules, and resting input/track borders on light grounds.

### Named Rules
**The Polarity-Matched Terracotta Rule.** Never use raw `#b8432e` as small body text on light plaster or as dark-mode text/icons. Use `terracotta` (`#b8432e`) for solid white-text button fills and 2px borders, `terracotta-ink` (`#9c3523`) for text on light grounds, and `terracotta-soft` (`#f09988`) for text and icons on dark Slate grounds.

**The Scarcity of Signal Rule.** Terracotta occupies a small, intentional fraction of any viewport—pointing only to the primary conversion path, the active track or page, and the 2px header/footer civic horizon line. Structural metadata belongs to Petrol Slate (`#264653`), never Terracotta.

## Typography

**Display Font:** Brygada 1918 (fallback: `Georgia, "Times New Roman", serif`) — loaded weights `500`, `600`, `700`, italic `500`.
**Body Font:** Golos Text (fallback: `system-ui, -apple-system, sans-serif`) — loaded weights `400`, `500`, `600`, `700`.
**Label/Mono Font:** JetBrains Mono (fallback: `ui-monospace, monospace`) — loaded weight `500`.

**Character:** Brygada 1918 brings restrained historical-civic gravitas to headings without ornate flourish; Golos Text—purpose-built for civic Russian and Latin interfaces—keeps dense legal explanations crisp across PT-BR, EN, and RU; JetBrains Mono renders OAB credentials, breadcrumbs, and numbered tracks (`01`–`06`) with archival tabular precision.

### Hierarchy
- **Display** (`600`, `1.9rem` mobile → `2.85rem` sm → `3.4rem` xl on Home; `2.25rem` → `3rem` on Service pages; line-height `1.06`–`1.08`, tracking `-0.02em`): Primary `<h1>` thesis statements with `text-wrap: balance` and `max-w-[20ch]` on Home.
- **Headline** (`600`, `1.875rem` mobile → `2.25rem` sm+, line-height `1.15`, tracking `-0.015em`): Section `<h2>` headings across light and dark architectural bands.
- **Title** (`600`, `1.25rem`–`1.5rem`, line-height `1.25`): Practice directory ledger headings, commitment pillars, process step titles, and FAQ disclosure questions (`1.125rem`–`1.25rem`).
- **Body** (`400`–`500`, `0.875rem`–`1.125rem`, line-height `1.6`–`1.65`): Positioning leads (`15px`–`18px`, max `64ch`), Answer-First legal briefs (`16px`–`17px`, max `68ch`), service summaries and body copy (`14px`–`16px`, max `54ch`–`68ch`) with `text-wrap: pretty`.
- **Label** (`500`, `10px`–`12px`, line-height `1.4`, tracking `0.06em`–`0.09em`, uppercase where structural, `font-variant-numeric: tabular-nums`): OAB credential plates, practice codes (`01`–`06`), scope tags, locale codes (`PT-BR`, `EN`, `RU`), table column headers, breadcrumbs, and form field labels.

### Named Rules
**The Trilingual Parity Rule.** Every type face in the stack (`Brygada 1918`, `Golos Text`, `JetBrains Mono`) ships full native Latin and Cyrillic glyphs. Never introduce a display or UI font that forces Russian (`/ru/`) routes to fall back to mismatched system typography.

**The No-Eyebrow Heading Rule.** Page `<h1>` and section `<h2>` headings open directly without decorative uppercase marketing kickers above them. Monospace uppercase text is reserved strictly for functional identifiers: OAB plates, breadcrumbs, interactive widget headers, form labels, and numbered ledger indexes (`01`–`06`).

## Layout

Pages sit within a centered `1440px` architectural frame (`max-w-[1440px]`) with responsive horizontal padding (`20px` mobile, `40px` tablet `md`, `56px` desktop `lg+`). All primary bands span full viewport width with 1px horizontal section rules (`limestone` on light bands, `slate-line` on dark bands) and alternate surface polarity to create scannable civic rhythm:

1. **Sticky Civic Bar:** Fixed `72px` (`h-[72px]`) Slate Ink header anchored by a `2px` bottom Terracotta rule; optional compact active-track subbar on service pages below `2xl`.
2. **First Viewport (Home Asymmetric Split):** 12-column grid splitting `8/4` at `lg` (`1024px+`). The left 8-column Ceramic Plaster plane houses the `<h1>`, concise lead, interactive 6-track Matter Router folio, and bottom metadata strip, separated by a 1px vertical Limestone divider from the right 4-column Slate Ink portrait and direct-channel rail.
3. **Alternating Content Bands:** Home flows through Ceramic Plaster + Slate Rail (Hero) → White Folio (2-column Practice Directory ledger) → Ceramic Plaster (6/6 Commitment & Principles) → Slate Ink (4-column How It Works steps) → Ceramic Plaster (4/8 FAQ) → Slate Ink (5/7 Conversion Anchor & Triage Form). Service pages follow the same polarity cadence (Plaster Hero + Answer-First → Folio Scope Table → Slate Process → Plaster FAQ → Folio 3-column Related Tracks → Slate Triage Form).
4. **Vertical Cadence:** Content bands use `64px` vertical padding on mobile (`py-16`, or `py-14` for compact inner bands) expanding to `96px` (`lg:py-24`) on desktop Home bands and `80px` (`lg:py-20`) on Service pages. Reading measures are constrained to `46ch`–`68ch`.

## Elevation & Depth

Consular Wayfinding is **flat and architectural by default**. Depth is communicated primarily through surface polarity stepping (`plaster` `#f2f0eb` → `folio` `#ffffff` on light grounds; `slate-ink` `#141a21` → `slate-elevated` `#1b232c` on dark grounds) and crisp 1px mineral hairlines rather than drop shadows or blur effects.

### Shadow Vocabulary
- **Elevated Folio** (`box-shadow: 0 12px 32px -18px rgba(20, 26, 33, 0.16)`): Applied sparingly to primary interactive document folios resting on Ceramic Plaster—specifically the hero Matter Router folio and light-theme Triage Form container—to give a subtle paper-on-stone lift without haloing.

### Named Rules
**The Hairline-First Rule.** Separate regions, columns, and rows with 1px `limestone` or `slate-line` borders and tonal surface contrast. Never apply ambient drop shadows to ledger entries, buttons, navigation bars, or dark-surface containers.

## Shapes

The entire visual world adheres to **uncompromising square architectural geometry (`0px` border radius)**. Every button, interactive track tile, folio card, portrait frame, channel row, table container, input field, checkbox area, and FAQ chevron box has crisp right-angled corners.

- **Structural hairlines:** `1px` solid `limestone` (`#d4cfc5`) on light grounds and `1px` solid `slate-line` (`#2a3642`) on dark grounds.
- **Civic horizon bars:** `2px` solid `terracotta` (`#b8432e`) beneath the sticky header and atop the global footer.
- **Documentary folio crown:** `3px` solid `petrol` (`#264653`) top border on the Matter Router folio and Service Answer-First brief block, marking authoritative interactive or summary dossiers.
- **Iconography geometry:** Minimal inline 24×24 viewBox SVGs rendered at `14px`–`20px` (`h-3.5` to `h-5`) with `1.75px` round-capped strokes (`fill="none"`, `stroke="currentColor"`), never decorative filled badges or emoji glyphs.

## Components

Every component is tactile yet restrained—zero-radius, high-contrast, keyboard-accessible (`2px solid #b8432e` focus-visible outline with `3px` offset), and transitions cleanly in `200ms`–`260ms` with `cubic-bezier(0.16, 1, 0.3, 1)` (disabled under `prefers-reduced-motion: reduce`).

### Buttons
- **Shape:** Sharp square corners (`0px` radius).
- **Primary:** Solid Terracotta (`#b8432e`) fill with White Folio (`#ffffff`) semibold `14px` text (`13px` in header), `12px 20px` padding (`10px 16px` in header, `14px 24px` on service hero/form submit).
- **Hover / Focus:** Transitions to Terracotta Hover (`#9a3523`); focus-visible shows a `2px` Terracotta outline offset by `3px`. Disabled form submit drops to `60%` opacity.
- **Secondary (Slate):** Solid Slate Ink (`#141a21`) fill with Ceramic Plaster (`#f2f0eb`) medium `14px` text, hovering to Petrol Slate (`#264653`). Used beside primary Telegram CTA to jump to the triage form.
- **Outline (Light & Dark):** On light grounds, `1px` Slate Ink border with Slate Ink text inverting to Slate Ink fill / Plaster text on hover. On dark grounds, `1px` Slate Line border with Plaster text shifting border to Terracotta and text to White on hover.

### Navigation
- **Sticky Civic Bar (`72px` height):** Slate Ink ground with `2px` Terracotta bottom border. Left anchors the `Brygada 1918` wordmark (`21.6px`–`24px`) paired at `xl+` with tabular mono `OAB/RS 117.903 · Região`. Center hosts `14px` nav links (`slate-muted` resting, `white` with `2px` Terracotta bottom border when active via `aria-current="page"`). Right houses the `PT-BR / EN / RU` monospace locale switcher (active locale underlined in `2px` Terracotta) and the primary Terracotta triage CTA.
- **Mobile Drawer:** Square `40×40px` bordered toggle button reveals a Slate Elevated drawer containing the OAB plate, locale switcher, 2-column primary navigation grid, and all 6 numbered service links (`01`–`06`).
- **Active Track Subbar:** On service deep-dive pages, renders an active track indicator chip (`1.5×1.5` Terracotta square dot + mono code/title in `terracotta-soft`) inline at `2xl` or as a slim Slate Elevated subbar below `2xl`.

### Interactive Matter Router Folio (Signature Component)
- **Container:** Crisp White Folio (`#ffffff`) with `1px` Limestone border, `3px` Petrol top crown, and subtle `elevated-folio` shadow (`p-4 sm:p-6`).
- **Track Selector (`role="radiogroup"`):** Responsive `2×3` (mobile) / `3×2` (sm+) grid of square radio buttons. Unselected tiles use translucent Plaster (`plaster/55`), `1px` Limestone border, `terracotta-ink` mono code (`01`–`06`), and `slate-ink` label, shifting to Petrol border and solid Plaster on hover. The active tile flips to solid Slate Ink (`#141a21`) with `terracotta-soft` code and Plaster text (`220ms cubic-bezier(0.16, 1, 0.3, 1)`).
- **Dynamic Context Panel:** Separated by a `1px` Limestone divider; updates scope metadata (`petrol`), guide link (`terracotta-ink`), concise preview, contextual prefilled Telegram CTA (`terracotta`), triage jump button (`slate-ink`), and dispatches `triage:select-area` so the Triage Form below pre-selects the chosen legal area. Anchored by a compact OAB ethical notice.

### Smart Triage Form & Inputs
- **Dual-Theme Container:** Supports `theme="dark"` (`slate-elevated/60` with `1px` `slate-line` border inside dark conversion bands) and `theme="light"` (`folio` with `1px` `limestone` border and `elevated-folio` shadow). Padding `24px` mobile / `32px` desktop (`p-6 md:p-8`).
- **Labels & Fields:** Uppercase `11px` JetBrains Mono labels (`slate-muted` on dark, `petrol` on light) above square full-width inputs/selects/textareas (`12px 14px` padding, `14px` text) arranged in two 2-column rows (area/profile and name/contact) above full-width preferred channel and summary fields. Dark inputs/selects use `slate-elevated` ground with `slate-line` border, white text, `color-scheme: dark`, and explicit `slate-ink` / `plaster` `<option>` styling for native dropdown consistency; light inputs use `folio` ground with `limestone` border and `slate-ink` text.
- **Focus & Validation:** Focus shifts border color cleanly to Terracotta (`#b8432e`). Inline validation errors render in a bordered `role="alert"` banner with `10%`–`15%` Terracotta tint. Submission either posts to the configured endpoint or generates a structured, clipboard-copyable Telegram triage summary (`aria-live="polite"` result box) with zero dead ends.
- **Consent Control:** Native `16×16px` checkbox styled with `accent-terracotta` beside explicit OAB/LGPD informational-triage consent copy.

### Practice Directory Ledger & Scope Table
- **Practice Ledger (Home Band 2):** Replaces generic floating icon cards with a 2-column architectural hairline ledger on White Folio (`1px` Limestone horizontal/vertical dividers). Each cell opens directly with its `Brygada 1918` `24px` `<h3>` link carrying the `terracotta-ink` mono code inline (`01`–`06`, preserving the global `2px` Terracotta `:focus-visible` outline), followed below by the `petrol` uppercase scope tag, concise summary, full-guide link with animated `arrow-right`, and direct contextual Telegram shortcut. Hover gently washes the cell with `plaster/50`.
- **Structured Scope Table (Service Pages):** Full-width scrollable table (`min-w-[640px]`) framed by `1px` Limestone border, Slate Ink header row with uppercase mono column labels, and alternating White Folio / `plaster/50` body rows (`20px 16px` cell padding) pairing bold scenarios, `petrol` mono legal pathways, and `ink-muted` focus notes.

### Portrait Credential Rail & Channel Rows
- **Portrait Anchor Rail:** Full-height Slate Ink column housing a Slate Elevated OAB identity plate, framed real portrait (`aspect-[4/4.4]`, `object-cover object-top`, `1px` `slate-line` border) with a `terracotta-soft` mono credential caption, and direct Telegram + Instagram channel rows.
- **Channel Rows:** Slate Elevated rectangular links (`1px` `slate-line` border, `12px 14px` padding) with `10px` mono channel label, handle text, and `terracotta-soft` icon; hover shifts border to Terracotta and nudges the icon `2px` right.

### FAQ Accordion
- **Structure:** Semantic `<details>` / `<summary>` disclosures separated by `1px` Limestone hairlines (zero card boxes). First item opens by default for immediate Answer-First visibility.
- **Indicator:** Square `24×24px` bordered chevron box (`limestone` border, `petrol` icon) that rotates `180deg` (`200ms`) and turns Terracotta border + icon when open.

## Do's and Don'ts

### Do:
- **Do** enforce strict square geometry (`0px` radius) and 1px `limestone` (`#d4cfc5`) / `slate-line` (`#2a3642`) hairlines across all containers, controls, and tables.
- **Do** match terracotta tokens to surface polarity: `#b8432e` for solid white-text CTAs and 2px borders, `#9c3523` (`terracotta-ink`) for text on light plaster/folio surfaces, and `#f09988` (`terracotta-soft`) for text/icons on dark Slate surfaces.
- **Do** preserve full Latin + Cyrillic font parity (`Brygada 1918` + `Golos Text` + `JetBrains Mono`) and tabular numerals (`.tabular`) on all credentials, codes (`01`–`06`), and dates across `/`, `/en/`, and `/ru/`.
- **Do** keep the Matter Router and Triage Form synchronized via `triage:select-area` and preserve the structured Telegram fallback when no backend form endpoint is configured.
- **Do** display OAB Provimento 205/2021 sober ethical notices (`OAB/RS 117.903`, informational triage disclaimer, no promise of outcome) adjacent to intake forms and service scopes.

### Don't:
- **Don't** introduce rounded pill buttons, floating SaaS cards, glassmorphism, decorative gradients, or dark-navy-and-gold courthouse motifs.
- **Don't** place decorative uppercase eyebrow kickers above `<h1>` or `<h2>` section headings; let display headings open cleanly.
- **Don't** add WhatsApp links, fabricated client testimonials, approval percentages, case counts, or outcome guarantees—all violate `PRODUCT.md` commitments and OAB Provimento 205/2021.
- **Don't** apply ambient drop shadows to ledger items, dark Slate containers, or buttons; reserve `.elevated-folio` strictly for primary light-ground interactive folios.
- **Don't** use raw `#b8432e` for small body links on light grounds or for labels on dark Slate surfaces where `terracotta-ink` or `terracotta-soft` is required for contrast.
