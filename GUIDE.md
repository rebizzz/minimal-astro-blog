# Writing Guide

This blog uses **Astro** (static HTML/CSS output with zero client-side JavaScript) and **Bun** inside `nix-shell`.

---

## 1. Starting the Nix Shell & Previewing

From the blog directory:

```bash
nix-shell
```

First-time setup (if `node_modules` isn't installed yet):
```bash
bun install
```

Daily commands inside `nix-shell`:
- **Live dev server** (auto-reloads on save):
  ```bash
  bun run dev
  ```
  Open `http://localhost:4321`.
- **Build static site** (outputs to `./dist/`):
  ```bash
  bun run build
  ```
- **Preview production build locally**:
  ```bash
  bun run preview
  ```
- **Type-check Astro & TypeScript**:
  ```bash
  bun run check
  ```

---

## 2. Creating a New Blog Post

Posts live in `src/content/posts/`. You can write either:
- **Plain Markdown (`.md`)** for text + standard Markdown images
- **MDX (`.mdx`)** when you want `<Figure />`, `<Gallery />`, or `<Video />` components

### Frontmatter
```yaml
---
title: "My First Post"
date: 2026-12-02
description: "Short summary shown on the home page and RSS feed."
tags: ["notes", "astro"]
draft: false
---
```

### Co-locating Media (Recommended)
Create a folder per post so images live right next to the post:

```text
src/content/posts/my-trip/
├── index.mdx
├── cover.jpg
├── photo-1.jpg
└── photo-2.jpg
```

---

## 3. Adding Images

### Standard Markdown
```markdown
![Alt text describing the image](./cover.jpg)
```

### Optimized Captioned Figure (`<Figure />`)
In an `.mdx` post, import the image and pass it to `<Figure />`. Astro automatically optimizes local raster images (`.jpg`, `.png`, `.webp`) and sets `width`/`height` + `loading="lazy"`:

```mdx
import Figure from '../../../components/Figure.astro';
import cover from './cover.jpg';

<Figure src={cover} alt="Mountain sunrise" caption="View from the ridge at 6am." />
```

You can also pass a string path for files in `public/`:
```mdx
<Figure src="/images/logo.png" alt="Logo" caption="Site logo" />
```

---

## 4. Adding Image Galleries

Use `<Gallery />` to render a responsive grid (automatically 2 columns on mobile, configurable on desktop via `cols={...}`):

```mdx
import Gallery from '../../../components/Gallery.astro';
import photo1 from './photo-1.jpg';
import photo2 from './photo-2.jpg';
import photo3 from './photo-3.jpg';

<Gallery
  images={[
    { src: photo1, alt: 'Trailhead' },
    { src: photo2, alt: 'Ridge' },
    { src: photo3, alt: 'Summit' },
  ]}
  cols={3}
  caption="Weekend hike snapshots"
/>
```

Clicking any image opens the full-resolution image in a new tab.

---

## 5. Embedding Videos

Import `<Video />` in an `.mdx` post:

```mdx
import Video from '../../../components/Video.astro';
```

### Local Video (`.mp4`, `.webm`)
Put the video in `public/videos/` and reference it:

```mdx
<Video src="/videos/clip.mp4" poster="/videos/thumb.jpg" caption="Local demo recording" />
```

Optional boolean props: `loop`, `muted`, `autoplay`.

### YouTube (privacy-enhanced `youtube-nocookie.com`)
Pass only the video ID (the part after `v=`):

```mdx
<Video youtube="dQw4w9WgXcQ" caption="Talk recording" />
```

### Vimeo
Pass only the numeric video ID:

```mdx
<Video vimeo="123456789" caption="Short film" />
```

---

## 6. Callouts (Admonitions)

Use `<Callout />` (`type="note" | "tip" | "warn"`) in `.mdx` posts for highlighted notes:

```mdx
import Callout from '../../../components/Callout.astro';

<Callout type="tip" title="Pro Tip">
  Hovering links automatically prefetches the next page.
</Callout>
```

---

## 7. Deploying

1. Update `site` in `astro.config.mjs` to your real domain (e.g. `https://example.com`).
2. Run `nix-shell --run "bun run build"`.
3. Upload the generated `dist/` directory to any static host (Nginx, Caddy, Cloudflare Pages, GitHub Pages, Netlify, S3, etc.).
