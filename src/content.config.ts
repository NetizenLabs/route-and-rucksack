import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['gear-reviews', 'buying-guides', 'pakistan-treks', 'hiking-tips']),
    subcategory: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lastChecked: z.coerce.date().optional(),
    author: z.string().default('Route & Rucksack'),
    // Honesty flags: exactly one should describe how the piece was produced.
    researchBased: z.boolean().default(true),
    handsOn: z.boolean().default(false),
    draft: z.boolean().default(false),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    changelog: z
      .array(z.object({ date: z.coerce.date(), note: z.string() }))
      .default([]),
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    sources: z
      .array(z.object({ label: z.string(), url: z.url().optional(), note: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { guides };
