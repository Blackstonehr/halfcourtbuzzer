# LANG Design System

This document defines the **single source of truth** for visual design:
colors, shadows, gradients, spacing, and tone. All components, pages,
and layouts MUST use these tokens. No hardcoded colors. No random shadows.

---

## Colors

Defined in `client/src/styles/tokens/colors.ts`.

Key groups:

- `brand`: primary deep navy palette for backgrounds, emphasis.
- `accent`: blue/gold/teal accents for CTAs, highlights, chips.
- `surface`: layered background surfaces (hero, cards, shells).
- `neutral`: grayscale for borders, text, subtle backgrounds.
- `state`: semantic colors (success, warning, danger, info).

### Usage

- Brand background: `bg-brand`, `bg-brand-soft`, `bg-surface`
- Text: `text-neutral-50`, `text-neutral-200`, `text-neutral-900`
- Borders: `border-neutral-700`, `border-accent-gold`
- Semantic states: `text-state-success`, `bg-state-danger/10`

**Rule:** Do not hardcode hex codes in components. Use Tailwind classes
mapped from `COLORS`.

---

## Shadows

Defined in `client/src/styles/tokens/shadows.ts`.

- `shadow-card`: default elevated card.
- `shadow-cardHover`: stronger hover elevation.
- `shadow-nav`: sticky navigation shadow.
- `shadow-soft`: subtle depth for micro-elements.
- `shadow-insetGlow`: used for inputs or highlighted containers.

**Rule:** No custom `box-shadow:` inline. Use the token shadows only.

---

## Gradients

Defined in `client/src/styles/tokens/gradients.ts`.

- `bg-hero`: primary hero background gradient.
- `bg-heroSoft`: subtle radial overlays for hero.
- `bg-card`: elevated card background.
- `bg-goldSheen`: decorative highlight for premium text/elements.

**Rule:** Gradients are reserved for:

- Hero backgrounds
- Key CTAs
- Premium badges/highlights

No random gradient experiments in random components.

---

## Spacing & Layout

Spacing tokens (Tailwind):

- Section Y padding:
  - `py-sectionY` (mobile)
  - `md:py-sectionYMd`
  - `lg:py-sectionYLg`

Containers:

- Use `max-w-7xl lg:max-w-screen-xl xl:max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16`
  as the default layout frame for main pages.

**Rule:** All top-level sections on pages should share the same container pattern.

---

## Typography

Typography reference in `client/src/styles/tokens/typography.ts`.

Hero title:

- `text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight`

Section titles:

- `text-2xl md:text-3xl lg:text-4xl font-semibold`

Body:

- `text-base md:text-lg text-neutral-200/90`

**Rule:**

- Each page has exactly one visual `<h1>` hero.
- Section headings use consistent levels and sizes.
- No random `text-6xl` slapped anywhere for drama.

---

## Usage Rules for AI (Cursor / Codex / GPT)

1. **Never** introduce raw hex colors in components.

2. **Always** use Tailwind classes backed by `COLORS`, `SHADOWS`, `GRADIENTS`.

3. Components must be visually consistent with:

   - shared container pattern

   - section vertical spacing tokens

   - typography scale defined here.

4. When in doubt:

   - Cards: `bg-surface`, `shadow-card`, `rounded-card`, `border border-neutral-800`

   - Hero: `bg-hero bg-heroSoft`, `text-neutral-50`

   - CTAs: `bg-accent-blue` or `bg-accent-gold` with strong contrast.

Changing the look & feel later is done by editing the token files,
not by touching every component.

