# Minimal Astro Blog

A fast, minimal static blog built with Astro 5, MDX, Pagefind, and Bun—configured with a reproducible Nix shell and GitHub Pages deployment out of the box.

**Live demo:** https://rebizzz.github.io/minimal-astro-blog/

![Minimal Blog preview](docs/preview.png)

## Features

- **Fast by default** — Static HTML output with inlined CSS, compressed HTML, Speculation Rules prerendering, and View Transitions.
- **Media-ready MDX** — `<Figure />` (AVIF optimization via Sharp), `<Gallery />` (responsive grid + native `<dialog>` lightbox), `<Video />` (lite YouTube facade, Vimeo, and local MP4/WebM), and `<Callout />`.
- **Editorial reading UX** — Reading time estimates, CSS scroll-driven progress bar, sticky table of contents with ScrollSpy, hover footnote popovers, copy-code buttons, and heading anchors.
- **Offline search** — Static full-text search indexed by Pagefind (`/` or `⌘K`), lazy-loaded only when opened.
- **Dynamic OG cards & RSS** — Build-time `1200×630` PNG social cards (`satori` + `sharp`) and an XSL-styled `/rss.xml` feed.
- **Notes & slash pages** — Short-form `/notes` stream, year-grouped `/archive`, `/about`, `/now`, and `/colophon`.
- **Optional Cloudflare counter** — Privacy-first Cloudflare Worker + KV script (`workers/visitor-counter.ts`) for per-post views and unique visitors.

## Getting Started

With Nix:

```bash
nix-shell --run "bun install && bun run dev"
```

Without Nix (requires [Bun](https://bun.sh)):

```bash
bun install
bun run dev
```

Open `http://localhost:4321`. See [GUIDE.md](GUIDE.md) for how to write posts and embed images, galleries, and videos.

## Configuration

Edit [`src/config/site.ts`](src/config/site.ts) to customize your site title, description, author, social links, and optional Cloudflare Worker counter URL (or copy `.env.example` to `.env`).

## Deploying to GitHub Pages

1. Push to `main`.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes `dist/` automatically.

## License

[MIT](LICENSE)
