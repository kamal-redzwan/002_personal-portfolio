import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kamalredzwan.com',
  // articles moved from /blog to /insights
  redirects: {
    '/blog': '/insights',
    '/blog/[...slug]': '/insights/[...slug]',
  },
  integrations: [
    sitemap({
      // thin tag listing pages and redirect stubs stay out of the index
      filter: (page) => !page.includes('/tags/') && !page.includes('/blog'),
    }),
  ],
});
