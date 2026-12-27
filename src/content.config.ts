import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Bao Huynh'),
    readTime: z.string().optional(),
    /** Drawing shown beside the post on the blog page. See `covers` in pages/blog/index.astro. */
    cover: z.enum(['gil']).optional(),
  }),
});

export const collections = { blog };
