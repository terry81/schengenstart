import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    key: z.string(),
    url: z.string(),
    order: z.number(),
    name: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    summary: z.string(),
    lead: z.string(),
    duration: z.string(),
    validity: z.string(),
    steps: z.array(z.object({ title: z.string(), text: z.string() })),
    eu: z.array(z.string()),
    faq,
    updated: z.coerce.date(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    key: z.string(),
    url: z.string(),
    order: z.number().default(100),
    standalone: z.boolean().default(false),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    lead: z.string(),
    faq,
    updated: z.coerce.date(),
  }),
});

export const collections = { services, guides };
