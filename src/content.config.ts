// Import utilities from `astro:content`
import { glob } from 'astro/loaders';
import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';

// Define a `type` and `schema` for each collection
const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogs' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    // set when an article is meaningfully revised; feeds the sitemap's lastmod
    updatedDate: z.coerce.date().optional(),
    description: z.string(),
    author: z.string(),
    tags: z.array(z.string()),
    // Studio articles carry a category and appear in the homepage Insights section
    category: z.enum(['Business', 'Guides', 'AI', 'Design', 'Process']).optional(),
    // Shown as the lead story on the homepage and the Insights page
    pinned: z.boolean().default(false),
  }),
});

// Case studies shown in the Projects section
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
    number: z.string(),
    title: z.string(),
    // fuller page title for search results, e.g. what kind of site it is
    seoTitle: z.string().optional(),
    summary: z.string(),
    url: z.string().url(),
    year: z.number(),
    role: z.string(),
    tags: z.array(z.string()),
    cover: image(),
    coverAlt: z.string(),
    // Phone screenshot shown alongside the desktop cover in Selected work
    coverMobile: image().optional(),
    // Background colour of the project's tile in Selected work
    tint: z.string().default('#d9d4c7'),
    // Unofficial or self-initiated work; shows a "Concept" pill
    concept: z.boolean().default(false),
    order: z.number().default(0),
    // articles to suggest on the project page; the articles link back here
    related: z.array(reference('postsCollection')).default([]),
  }),
});

// Malay translations of the articles, served at /ms/artikel/<file name>/.
// `en` names the English original; dates, category and pinning come from it.
const postsMsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogs-ms' }),
  schema: z.object({
    en: reference('postsCollection'),
    title: z.string(),
    description: z.string(),
  }),
});

// Malay translations of the case studies, served at /ms/projek/<file name>/.
// Images, links, dates and ordering come from the English original.
const projectsMsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects-ms' }),
  schema: z.object({
    en: reference('projectsCollection'),
    title: z.string(),
    seoTitle: z.string().optional(),
    summary: z.string(),
    role: z.string(),
    tags: z.array(z.string()),
    coverAlt: z.string(),
  }),
});

// Export a single `collections` object to register your collection(s)
export const collections = {
  postsCollection,
  projectsCollection,
  postsMsCollection,
  projectsMsCollection,
};
