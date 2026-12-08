# www.fernandoike.com

Personal engineering hub and bilingual technical publication by **Fernando Ike (`@fike`)**, built with **Astro 7**, **Node 24**, **TypeScript**, **Shiki**, **Pagefind**, and modern CSS (`light-dark()`, `@view-transition`, scroll-driven progress).

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local Astro dev server (http://localhost:4321)
npm run build    # Build static site into dist/ and generate Pagefind search index
npm run preview  # Preview the built static site locally (http://localhost:4321)
npm run check    # Run Astro + TypeScript diagnostics
npm run verify   # Validate all 169 published posts, 434 301 redirects, SEO tags, RSS, OG images, and Pagefind
```

## Structure

- `src/content/posts/{pt,en}/` — Bilingual Markdown archive (`155` Portuguese, `18` English; `169` published + `4` drafts)
- `src/pages/[lang]/` — Bilingual routes (`/` home hub, `/posts/`, `/projects/`, `/talks/`, `/about/`, `/tags/`, `/categories/`, `/index.xml`, `/rss.xml`)
- `src/pages/og/` — Build-time OpenGraph PNG generation via `satori` + `@resvg/resvg-js`
- `public/_redirects` & `netlify.toml` — Netlify static deployment and `301` legacy permalink preservation
- `PRODUCT.md` & `DESIGN.md` — Product specification and design system tokens
