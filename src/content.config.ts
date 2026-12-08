import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(''),
    date: z.coerce.date(),
    year: z.string().regex(/^\d{4}$/),
    month: z.string().regex(/^\d{2}$/),
    day: z.string().regex(/^\d{2}$/),
    postSlug: z.string().min(1),
    lang: z.enum(['pt', 'en']),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    sourceFile: z.string().optional(),
  }),
});

export const collections = { posts };
