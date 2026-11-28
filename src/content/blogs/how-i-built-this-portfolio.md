---
title: 'How I Built This Portfolio: Minimal, Dark, and on Cloudflare'
pubDate: 2026-10-19
description: 'Why I chose a minimal dark design, moved from Vercel to Cloudflare, and what keeps breaking when Astro updates'
author: 'Kamal Redzwan'
tags: ['astro', 'cloudflare', 'learning in public']
---

This site is my own corner of the internet, so I made the choices I like. Here's how it came together.

## The design: minimal, dark, quiet

I love a minimal website. I wanted a dark background, clean type, and as little animation as I could get away with. A portfolio should let the work and the writing do the talking, and animations tend to compete with both.

Less on the screen also means less to maintain, and less that can break.

## The stack

The site runs on Astro. Posts are Markdown files in a content collection, and smaller bits like the about text live in JSON files. Adding a post means adding a file. There's no database and no admin panel.

## Vercel to Cloudflare

The site started on Vercel. I moved it to Cloudflare as soon as I looked at how its pricing works, because I like that model better. Moving a static site was straightforward, and I haven't looked back.

## The annoying part

Astro updates often, and every so often an update breaks something in my code. It's the most annoying part of building this site. It's usually a few hours of debugging and reading the docs.

What helps:

- Read the upgrade notes before updating, not after something breaks.
- Update in a separate branch.
- Run a build before committing.
- Keep the code simple, so there's less to break.

Reading the docs is how I learn anyway, so even the annoying part teaches me something.

## What's next

Two things are still on my list. The first is small hover animations, which I'll keep subtle to match the minimal style. The second is a light mode toggle, even though I'm a dark-mode person myself.

If you're thinking about building your own site, start small, pick a look you love, and expect it to need a little maintenance now and then.
