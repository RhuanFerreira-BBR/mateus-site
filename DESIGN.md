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

<!-- impeccable:design-map -->
Name: Mateus Szczepanski — Consular Wayfinding
Colors: primary: terracotta #b8432e; secondary: petrol #264653; neutral: slate-ink #141a21; primary: terracotta-hover #9a3523; primary: terracotta-ink #9c3523; primary: terracotta-soft #f09988 (+8 more in the sidecar)
Fonts: Brygada 1918 (display, headline, title); Golos Text (body); JetBrains Mono (label)
Spacing: xs 8px, sm 12px, md 16px, lg 24px, xl 32px, section-sm 56px, section-md 64px, section-lg 96px, header-h 72px, container-max 1440px
Radius: none 0px
North Star: "Consular Wayfinding"
Rules:
- The Polarity-Matched Terracotta Rule. Never use raw `#b8432e` as small body text on light plaster or as dark-mode text/icons.
- The Scarcity of Signal Rule. Terracotta occupies a small, intentional fraction of any viewport—pointing only to the primary conversion path, the active track or page, and the 2px header/footer civic horizon line.
- The Trilingual Parity Rule. Every type face in the stack (`Brygada 1918`, `Golos Text`, `JetBrains Mono`) ships full native Latin and Cyrillic glyphs.
- The No-Eyebrow Heading Rule. Page `<h1>` and section `<h2>` headings open directly without decorative uppercase marketing kickers above them.
- The Hairline-First Rule. Separate regions, columns, and rows with 1px `limestone` or `slate-line` borders and tonal surface contrast.
Elevation:
- Elevated Folio: 0 12px 32px -18px rgba(20, 26, 33, 0.16)
Don't:
- Don't introduce rounded pill buttons, floating SaaS cards, glassmorphism, decorative gradients, or dark-navy-and-gold courthouse motifs.
- Don't place decorative uppercase eyebrow kickers above `<h1>` or `<h2>` section headings; let display headings open cleanly.
- Don't add WhatsApp links, fabricated client testimonials, approval percentages, case counts, or outcome guarantees—all violate `PRODUCT.md` commitments and OAB Provimento 205/2021.
- Don't apply ambient drop shadows to ledger items, dark Slate containers, or buttons; reserve `.elevated-folio` strictly for primary light-ground interactive folios.
- Don't use raw `#b8432e` for small body links on light grounds or for labels on dark Slate surfaces where `terracotta-ink` or `terracotta-soft` is required for contrast.
Map: PRODUCT.md
Full: .impeccable/design-full.md (read a section when you need its detail)
