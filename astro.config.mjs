import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://kamalredzwan.com';

/*
 * Last-modified date per article URL, from frontmatter: updatedDate if set,
 * else pubDate. Content collections aren't available in the config, so the
 * frontmatter is read straight from the Markdown files.
 */
const blogDir = new URL('./src/content/blogs/', import.meta.url);
const postDates = new Map();
for (const file of readdirSync(blogDir).filter((f) => /\.mdx?$/.test(f))) {
  const fm = readFileSync(new URL(file, blogDir), 'utf8').split('---')[1] ?? '';
  const date = (key) => fm.match(new RegExp(`^${key}:\\s*['"]?([^'"\\n]+)`, 'm'))?.[1];
  const d = new Date(date('updatedDate') ?? date('pubDate'));
  if (!isNaN(d)) postDates.set(`${SITE}/insights/${file.replace(/\.mdx?$/, '')}/`, d);
}
// the home page and the Insights index change whenever an article is added
const newestPost = new Date(Math.max(...postDates.values()));

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // articles moved from /blog to /insights
  redirects: {
    '/blog': '/insights/',
    '/blog/[...slug]': '/insights/[...slug]',
  },
  integrations: [
    sitemap({
      // thin tag listing pages and redirect stubs stay out of the index
      filter: (page) => !page.includes('/tags/') && !page.includes('/blog'),
      serialize(item) {
        const lastmod =
          postDates.get(item.url) ??
          ([`${SITE}/`, `${SITE}/insights/`].includes(item.url) ? newestPost : undefined);
        if (lastmod) item.lastmod = lastmod.toISOString();
        return item;
      },
    }),
  ],
});
