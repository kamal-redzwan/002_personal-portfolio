---
title: 'Why I Built This Portfolio With Astro'
pubDate: 2025-04-22
description: 'A few things I like about Astro after using it to build my own site'
author: 'Kamal Redzwan'
tags: ['astro', 'learning in public']
---

I wanted a portfolio that loads fast, is easy to update, and doesn't make me fight a framework just to write a blog post. Astro fit that better than anything else I tried.

## Fast by default

Astro builds your pages to plain HTML and sends JavaScript only where you ask for it. For a portfolio, where most of the content is text and images, that's what I want. I don't have to do anything clever to get a quick site.

## Writing posts is just writing

Every post on this site is a Markdown file in a folder. I write it, add a title, date and tags at the top, and it shows up on the blog. Content collections check those fields for me, so a missing date gets caught when I build instead of after I publish.

## Components that don't get in the way

If you've written HTML, `.astro` files feel familiar. You write markup, drop in a bit of logic at the top, and reuse pieces like the navigation or the about section across pages. After my WordPress and PHP days, it felt familiar and a lot tidier.

## The docs are good

Astro's documentation is where I learned most of this, which fits with how I like to learn. Short pages, clear examples, and a tutorial that builds a real blog.

## Would I recommend it?

For a portfolio, a blog, or a documentation site, yes. If you're building something with lots of live, interactive state, you may want a different tool. For a personal site that mostly shows words and projects, Astro stays out of the way, and that's why I picked it.
