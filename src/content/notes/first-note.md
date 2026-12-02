---
title: "Astro + Bun + Pagefind in 10ms"
date: 2026-12-02
tags: ["til", "astro"]
---

Pagefind indexes the built `dist/` HTML after `astro build` in ~11ms and lazy-loads only when the search dialog opens—zero search JS on normal page loads.
