// Import utilities from `astro:content`
import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

// Define a `type` and `schema` for each collection
const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogs' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    author: z.string(),
    tags: z.array(z.string()),
  }),
});

// Case studies shown in the Projects section
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    number: z.string(),
    title: z.string(),
    summary: z.string(),
    url: z.string().url(),
    year: z.number(),
    role: z.string(),
    tags: z.array(z.string()),
    cover: z.string(),
    coverAlt: z.string(),
    order: z.number().default(0),
  }),
});

// Export a single `collections` object to register your collection(s)
export const collections = {
  postsCollection,
  projectsCollection,
};
