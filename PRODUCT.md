# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 static SSG + TypeScript + Modern CSS + Shiki + Pagefind

## Users

- **Software & Platform Engineers**: Readers arriving via search, RSS, or social links looking for deep-dive technical essays on DevOps, SRE, Observability (OpenTelemetry), Containers, Debian/Linux, and AppSec.
- **Open-Source Evaluators & Peers**: Engineers inspecting Fernando Ike's open-source tools (Uirapia, Molock, Sumex, Kanbrio), talks, podcasts, and community background.
- **International Readers**: English-speaking readers accessing the English essays, projects, and bio (`/en/`), alongside the primary Brazilian Portuguese audience (`/pt/`).

## Product Purpose

**www.fernandoike.com** is Fernando Ike's (`fike`) personal engineering hub and bilingual technical publication. It unifies his active software engineering, AppSec, and Rust open-source work with a searchable, durable archive of 173 essays published since 2012, talks, and community leadership.

## Positioning

An authentic, zero-tracker, static-first personal engineering site and long-form technical publication built with modern web platform primitives — bridging hands-on Rust systems/AppSec engineering with over a decade of infrastructure, DevOps, and open-source writing.

## Operating Context

- Hosted statically on Netlify (`https://www.fernandoike.com`) with `301` redirect preservation for all historical Hugo/Octopress permalinks and taxonomies.
- Bilingual directory structure: `/pt/` (Portuguese, default root redirect) and `/en/` (English), plus `/pt/index.xml` and `/en/index.xml` RSS feeds.
- Zero third-party analytics trackers (no Google Analytics, no Disqus) and full-text client-side static search via Pagefind.

## Capabilities and Constraints

- **Confirmed capabilities**:
  - Home hub (`/pt/` and `/en/`) presenting Fernando Ike's current engineering focus, featured open-source projects, recent writings, and community/talks highlights.
  - Full-text static search across all 173 articles via Pagefind (`/` or `Ctrl/Cmd + K` dialog).
  - Projects showcase (`/pt/projects/`, `/en/projects/`) and Talks & Podcasts archive (`/pt/talks/`, `/en/talks/`).
  - Separate language-specific About pages (`/pt/about/`, `/en/about/`) replacing the outdated 2017 bio and broken Formspree form.
  - Complete migration of all 173 articles (`155` PT, `18` EN) preserving `/[lang]/[year]/[month]/[day]/[slug]/` URLs, dual-theme Shiki syntax highlighting, copy-to-clipboard code blocks, optional TOC, and dynamic build-time OpenGraph images.
- **Constraints**:
  - 100% static HTML/CSS/minimal progressive enhancement JS (zero SPA runtime bloat).
  - All 173 historical URLs, RSS feed paths (`/pt/index.xml`, `/en/index.xml`), and legacy `_redirects` targets must resolve cleanly without 404s.
  - Strictly factual content: no fabricated metrics, testimonials, or unverified claims.

## Brand Commitments

- Name: **Fernando Ike** (`fike`).
- Tone: Direct, technical, grounded, understated, and honest.
- Real assets on hand: `static/images/fike_foto.png`, 173 real Markdown articles, ~130 real images, verified open-source repositories (`fike/uirapia`, `fike/molock`, `fike/kanbrio`, `fike/fastapi-blog`, `fike/pontocafe`) and `Sumex` (R&D / Private Preview).

## Evidence on Hand

- Legacy Hugo repository (`content/portuguese/post/` — 155 posts, `content/english/post/` — 18 posts, `content/_redirects`, `static/images/`).
- Verified GitHub repositories under `@fike` (`uirapia`, `molock`, `kanbrio`, `sumex`, `fastapi-blog`, `pontocafe`).

## Product Principles

1. **Preserve the web archive**: Every historical article URL, taxonomy route, and RSS feed remains unbroken.
2. **Reading & technical clarity first**: Comfortable measure (`68–72ch`), high-contrast syntax highlighting, and fast static search.
3. **Zero trackers, platform native**: No surveillance scripts; embrace native CSS (`light-dark()`, `@view-transition`, `animation-timeline: scroll()`) and native `<dialog>`.
4. **Honest engineering craft**: Represent only real projects, real dates, and real bio details.

## Accessibility & Inclusion

- WCAG AA contrast (≥ 4.5:1 body and metadata text, ≥ 3:1 large text and UI borders) across both light and dark modes.
- Accurate document `<html lang>` (`pt-BR` vs `en`), unrestricted mobile pinch-to-zoom, skip-to-content link, semantic HTML5 landmarks, single `<h1>` per page, and `prefers-reduced-motion` support.
