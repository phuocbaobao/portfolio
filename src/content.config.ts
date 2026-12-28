import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  description: z.string().default(''),
  tags: z.array(z.string()).default([]),
  author: z.string().default('Bao Huynh'),
  readTime: z.string().optional(),
  /** Drawing shown beside the post on the blog page. See `covers` in pages/blog/index.astro. */
  cover: z.enum(['gil', 'pandas', 'polars']).optional(),
});
const posts = (folder: string) =>
  defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${folder}` }), schema });

/** `blogVi` holds Vietnamese versions. A file with the same name as an English post is its translation. */
export const collections = { blog: posts('blog'), blogVi: posts('blog-vi') };
