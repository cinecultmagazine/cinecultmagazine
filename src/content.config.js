import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    author: z.string().optional(),
    date: z.coerce.date().optional(),
    category: z.enum(['film-reviews', 'short-films', 'interviews']),
    era: z.array(z.string()).optional(),
    cover: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});
export const collections = { articles };
