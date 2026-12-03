import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://kamalredzwan.com',
  // articles moved from /blog to /insights
  redirects: {
    '/blog': '/insights',
    '/blog/[...slug]': '/insights/[...slug]',
  },
});
