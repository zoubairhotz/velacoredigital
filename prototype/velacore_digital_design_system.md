---
name: "Velacore Digital"
description: "Enterprise digital transformation, Odoo ERP integration, and cloud infrastructure design system supporting both crisp corporate light mode and high-tech dark mode."
---

## Overview

Velacore Digital embodies precision engineering, executive clarity, and measurable digital growth. Built for enterprise decision-makers in Morocco and internationally, the interface balances authoritative deep navy foundations with electric blue and cyan technical accents.

The visual language pairs **Corporate Modern** structure—generous whitespace, crisp 1px borders, tabular metrics, and clear hierarchy—with subtle **Glassmorphism** accents on elevated cards and interactive overlays. Light mode (`#F8FAFC` / `#131F3A`) anchors the flagship corporate experience and mobile app, while dark mode (`#0B1120` / `#06B6D4`) delivers a high-contrast, futuristic cloud-infrastructure showcase.

## Colors

The palette pairs Velacore's signature electric blue (`#2089D1`) and deep navy (`#131F3A`) with high-contrast semantic roles. In light mode, pristine slate-white surfaces (`#F8FAFC`) and crisp `#FFFFFF` cards keep dense ERP and consulting information effortless to scan. In dark mode, deep obsidian navy (`#0B1120`) and dark slate containers frame vibrant cyan (`#06B6D4`) and electric blue (`#2089D1`) highlights without glare.

- **Brand tokens (`brand-blue`, `brand-navy`, `brand-cyan`, `brand-slate`):** Exact Velacore brand hexes used for logos, decorative accents, and key highlights.
- **Semantic roles (`light:` / `dark:`):** Contrast-verified surface, container, and foreground pairs (`primary` `#006098` in light mode ensures >= 4.5:1 contrast with `#FFFFFF` button text).

```yaml
colors:
  brand-blue: "#2089D1"
  brand-navy: "#131F3A"
  brand-cyan: "#06B6D4"
  brand-slate: "#5E6F84"
  success: "#059669"
  light:
    primary: "#006098"
    on-primary: "#FFFFFF"
    primary-container: "#E8F2FF"
    on-primary-container: "#001D33"
    secondary: "#00687A"
    on-secondary: "#FFFFFF"
    secondary-container: "#D8F6FF"
    on-secondary-container: "#003640"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#F8FAFC"
    on-background: "#131F3A"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E8EEF5"
    surface-container-high: "#DCE4EF"
    on-surface: "#131F3A"
    on-surface-variant: "#5E6F84"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
  dark:
    primary: "#2089D1"
    on-primary: "#1C1C1C"
    primary-container: "#004A77"
    on-primary-container: "#CEE5FF"
    secondary: "#06B6D4"
    on-secondary: "#001F26"
    secondary-container: "#004E5C"
    on-secondary-container: "#ACEDFF"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#0B1120"
    on-background: "#F8FAFC"
    surface: "#0B1120"
    surface-dim: "#070B16"
    surface-bright: "#1E293B"
    surface-container-lowest: "#080D1A"
    surface-container-low: "#111827"
    surface-container: "#162033"
    surface-container-high: "#1E293B"
    on-surface: "#F8FAFC"
    on-surface-variant: "#94A3B8"
    outline: "#64748B"
    outline-variant: "#1E293B"
```

## Typography

**Plus Jakarta Sans** leads all display and section headlines with geometric authority and tight tracking, while **Inter** handles body copy, navigation, form controls, and dense ERP module descriptions. **JetBrains Mono** is reserved for technical metrics, SLA percentages, and infrastructure identifiers. Every display and headline token above `32px` includes a `-mobile` counterpart for `390px` viewports.

```yaml
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 64px
    letterSpacing: -1.2px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts (`1920px` corporate and `1440px` dark-tech) use a centered max-width content container (`1280px`–`1440px`) inside full-bleed edge-to-edge section bands with a 12-column grid and `24px`–`32px` gutters. Mobile screens (`390px`) use a single-column fluid grid with `16px` horizontal page padding and `16px` card gutters on a strict `4px`/`8px` spacing scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 20px
```

## Elevation & Depth

Light mode relies on clean tonal surface stepping (`#F8FAFC` page ground -> `#FFFFFF` cards) paired with crisp `1px` `outline-variant` borders and ultra-soft ambient shadows (`0 8px 24px -8px rgba(19, 31, 58, 0.08)`). Dark mode uses elevated slate layers (`#0B1120` -> `#111827` -> `#162033`) with translucent glassmorphic borders and subtle cyan/blue edge highlights rather than heavy drop shadows.

## Shapes

Modern rounded geometry balances enterprise rigor with approachable polish: `8px` (`DEFAULT`) for buttons and inputs, `12px` (`md`) and `16px` (`lg`) for service cards and Odoo software mockups, and `full` pills for trust badges, language switchers, and status chips.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and purposeful: hover and focus state transitions settle in `150ms` (`ease-out`), while drawer, tab, and modal reveals decelerate over `250ms`. Only `transform`, `opacity`, and color properties animate, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, measurable, and direct—confident French corporate consulting copy ("Un interlocuteur unique, un impact mesurable") without empty buzzwords.
- **Capitalisation:** Sentence case for headlines, descriptions, and form labels; concise title-case or verb-led phrases for CTAs ("Demander un audit", "Découvrir nos services", "Prendre RDV", "Démarrer un projet").
- **Numbers & metrics:** Always formatted with `tabular-nums` (`50+ Projets`, `99% Uptime`, `15+ Consultants Certifiés`, `+212 6 65 17 50 53`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
