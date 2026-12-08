---
name: Fernando Ike (@fike)
description: Mineral Slate and Blueprint Ultramarine editorial ledger for software engineering, AppSec, and bilingual long-form writing.
colors:
  primary: "#1849a9"
  primary-hover: "#10357e"
  primary-soft: "#e5edff"
  primary-dark: "#7aa7ff"
  primary-dark-hover: "#a4c3ff"
  primary-dark-soft: "#172746"
  mineral-canvas: "#f8fafc"
  mineral-surface: "#eef2f7"
  mineral-elevated: "#ffffff"
  obsidian-canvas: "#0f131a"
  obsidian-surface: "#161c26"
  obsidian-elevated: "#1e2633"
  ink-primary: "#111827"
  ink-secondary: "#334155"
  ink-muted: "#4b5563"
  frost-primary: "#eef2f6"
  frost-secondary: "#b8c2d0"
  frost-muted: "#94a3b8"
  hairline-subtle: "#d9e1ec"
  hairline-strong: "#b3c0d1"
  hairline-dark-subtle: "#283242"
  hairline-dark-strong: "#3e4c63"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "3.45rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3.25rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.mineral-elevated}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1.05rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.mineral-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1.05rem"
  tag-pill:
    backgroundColor: "{colors.mineral-surface}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "0.2rem 0.6rem"
  project-entry:
    backgroundColor: "{colors.mineral-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "1.25rem"
---

# Design System: Fernando Ike (@fike)

## Overview

**Creative North Star: "The Systems & Editorial Ledger"**

The visual language pairs an archival engineering ledger with crisp long-form technical publishing. Every layout decision privileges direct evidence over ornament: active Rust open-source work, tabular dates, high-contrast prose, and deterministic navigation replace legacy card clutter and promotional hero chrome.

Light and dark themes operate natively through CSS `color-scheme: light dark` and `light-dark()` with `prefers-color-scheme` fallbacks and instant pre-paint persistence. Surfaces rely on crisp mineral slate paper in light mode and deep obsidian slate in dark mode, anchored by a single blueprint ultramarine accent.

**Key Characteristics:**
- Self-hosted variable typography (`Source Serif 4`, `Public Sans`, `JetBrains Mono`) with zero external font CDNs.
- Hairline `1px` borders and surface contrast replacing decorative drop shadows.
- Tabular numeric alignment (`font-variant-numeric: tabular-nums`) on all dates, counts, and reading times.
- Native browser surfaces (`::selection`, `caret-color`, `scrollbar-color`, `<dialog>`, `@view-transition`, `animation-timeline: scroll()`).

## Colors

A restrained two-mode neutral architecture with one disciplined ultramarine accent that carries links, focus rings, reading progress, and primary calls to action.

### Primary
- **Blueprint Ultramarine** (`#1849a9` light / `#7aa7ff` dark): Used for inline hyperlinks, active navigation indicators, `:focus-visible` outlines, the CSS scroll reading progress bar, primary buttons, and active Open Source status badges.
- **Blueprint Deep / Mist** (`#10357e` light / `#a4c3ff` dark): Hover states for interactive links and primary buttons.
- **Blueprint Tint** (`#e5edff` light / `#172746` dark): Subtle background tint for text selection (`::selection`) and OSS status pills.

### Neutral
- **Mineral Canvas / Obsidian Canvas** (`#f8fafc` light / `#0f131a` dark): Primary page background.
- **Mineral Surface / Obsidian Surface** (`#eef2f7` light / `#161c26` dark): Secondary containers, project ledger blocks, footer, search result cards, and filter bars.
- **Elevated Surface** (`#ffffff` light / `#1e2633` dark): Input fields and interactive button surfaces.
- **Primary Ink** (`#111827` light / `#eef2f6` dark): Headlines, article prose, and high-emphasis labels (≥15:1 contrast on canvas).
- **Secondary Ink** (`#334155` light / `#b8c2d0` dark): Summaries, navigation links, and blockquotes (≥8:1 contrast).
- **Muted Ink** (`#4b5563` light / `#94a3b8` dark): Dates, reading time, and tabular metadata (≥5.5:1 contrast, always WCAG AA compliant).
- **Structural Hairlines** (`#d9e1ec` / `#b3c0d1` light, `#283242` / `#3e4c63` dark): Horizontal rules separating ledger rows, masthead divisions, and input frames.

### Named Rules
**The Contrast Floor Rule.** Even muted metadata, dates, and code labels must maintain at least 4.5:1 contrast against their parent surface in both light and dark modes.

**The Single Accent Rule.** Blueprint Ultramarine is the sole chromatic accent across the interface; status distinction uses border weight and concise text labels rather than decorative rainbow badges.

## Typography

**Display & Editorial Font:** `Source Serif 4` (with `Georgia, "Times New Roman", serif` fallback)
**Body & UI Font:** `Public Sans` (with `system-ui, -apple-system, sans-serif` fallback)
**Code & Tabular Data Font:** `JetBrains Mono` (with `ui-monospace, monospace` fallback)

**Character:** Editorial authority meets technical precision. `Source Serif 4` gives headlines and article titles crisp calligraphic weight, `Public Sans` keeps UI controls and long-form prose neutral and legible, and `JetBrains Mono` isolates code blocks and tabular timestamps.

### Hierarchy
- **Display** (`700`, `clamp(2.15rem, 1.5rem + 2.4vw, 3.45rem)`, `1.08` line-height): Home masthead thesis (`h1`).
- **Headline** (`700`, `clamp(1.9rem, 1.45rem + 1.7vw, 2.75rem)`, `1.12` line-height): Article and section page titles (`h1`).
- **Title** (`700`, `clamp(1.4rem, 1.15rem + 0.9vw, 1.85rem)`, `1.18` line-height): Section headers (`h2`) and project titles.
- **Body** (`400`, `1.0625rem`, `1.72` line-height): Long-form article prose constrained to `38rem` (`608px`) so rendered lines stay comfortably under 75 characters.
- **Label / Mono** (`400–500`, `0.85rem`, `1.4` line-height): Dates, reading times, year headers, keyboard shortcuts, and fenced code blocks.

### Named Rules
**The Readable Measure Rule.** Long-form prose containers never exceed `38rem` (`--max-width-prose`) and apply `text-wrap: pretty` on paragraphs and `text-wrap: balance` on headings (`h1`–`h4`).

**The Honest Monospace Rule.** `JetBrains Mono` is reserved strictly for code, tabular dates/counts (`font-variant-numeric: tabular-nums`), handles, and keyboard hints — never as decorative styling on prose headings.

## Layout

The site container caps at `68rem` (`--max-width-site`) with fluid inline padding (`clamp(1.125rem, 3vw, 2.25rem)`).
- **Home Masthead:** Asymmetric two-column grid (`1.55fr` / `0.9fr`) above a `1px` strong border divider, collapsing cleanly to one column below `54rem`.
- **Ledger Lists:** Two-column tabular rows (`7.5rem` date/role column + fluid content column) separated by subtle `1px` bottom borders, collapsing to stacked single column below `42rem`.
- **Projects Grid:** Two-column grid (`repeat(2, minmax(0, 1fr))`) collapsing to one column below `48rem`.
- **Article Reader:** Two-column shell (`minmax(0, 38rem)` prose + sticky right-hand Table of Contents when ≥3 headings exist), moving the TOC inline above the prose below `62rem`.

## Elevation & Depth

Surfaces are flat by default and establish hierarchy through tonal stepping (`canvas` → `surface` → `elevated`) and `1px` hairline borders rather than drop shadows. Only the modal Pagefind `<dialog>` carries a soft backdrop shadow (`0 20px 50px rgba(0, 0, 0, 0.28)`) and `backdrop-filter: blur(4px)` backdrop to separate top-layer focus from the page behind it.

### Named Rules
**The Flat-By-Default Rule.** Cards, ledger rows, and code containers use `1px` borders and surface shifts; interactive hover transitions border color and ink without synthetic elevation jumps.

## Shapes

Sharp, restrained corners across all surfaces: `4px` (`--radius-sm`) on buttons, inputs, tags, and portraits; `6px` (`--radius-md`) on project blocks, code containers, and TOC wells; `8px` (`--radius-lg`) exclusively on the modal search dialog.

## Components

### Buttons
- **Shape:** Subtle corner radius (`4px`), minimum `2.75rem` (`44px`) touch height.
- **Primary:** Blueprint Ultramarine background (`#1849a9` light / `#7aa7ff` dark) with contrasting ink (`#ffffff` / `#0f131a`) and `0.55rem 1.05rem` padding.
- **Secondary / Icon Controls:** Surface or transparent fill with `1px` border (`--border-strong` or `--border-subtle`); hover shifts border and text to the active accent.

### Tag Pills & Status Badges
- **Style:** `4px` radius, `0.78rem` monospace text, `1px` hairline border on `--bg-surface`.
- **OSS Status:** Uses `--accent` border and text over `--accent-soft` tint to distinguish active repositories from `R&D / Private Preview` entries.

### Navigation
- **Sticky Header:** Translucent canvas backdrop (`backdrop-filter: blur(12px)`), `1px` bottom hairline, wordmark `@fike`, five top-level links (`Início/Home`, `Artigos/Articles`, `Projetos/Projects`, `Palestras/Talks`, `Sobre/About`), Pagefind `<dialog>` trigger (`/`), two-state light/dark toggle, and direct `PT`/`EN` switcher. Mobile viewports below `52rem` collapse into an explicit `Menu` disclosure button with `44px+` touch targets.

### Code Blocks & Reading Progress
- **Code Blocks:** Dual-theme Shiki highlighting (`github-light-high-contrast` and `github-dark-default`) switched in pure CSS via `--shiki-light` and `--shiki-dark`, wrapped with a surface top bar displaying language name and accessible copy button.
- **Reading Progress:** Fixed `3px` top accent bar driven purely by CSS `animation-timeline: scroll(root block)` and disabled automatically under `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do:
- **Do** keep `color-scheme: light dark` on `:root` and use semantic CSS variables (`--bg-*`, `--text-*`, `--accent`) across every component.
- **Do** preserve `38rem` max prose measure (`--max-width-prose`) and `tabular-nums` on all dates and counts.
- **Do** ensure every interactive element satisfies at least `2.5rem`–`2.75rem` hit height and keeps visible `:focus-visible` outlines (`2px solid var(--accent)`).

### Don't:
- **Don't** reintroduce warm cream/beige backgrounds or gray-on-white low-contrast metadata (`< 4.5:1`).
- **Don't** add eyebrow kickers above headings, numbered decorative section badges (`01 / 02`), or third-party tracking scripts.
- **Don't** lock mobile viewport scaling (`maximum-scale=1`) or omit explicit `lang` attributes (`pt-BR` / `en`).
