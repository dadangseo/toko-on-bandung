import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date().optional(),
    category: z.string().default('Info'),
    image: z.string().nullable().default(null),
    relatedProducts: z.array(z.string()).default([]),
  }),
});

const jasa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jasa' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    serviceType: z.string().default('Jasa Kaos Custom'),
    price: z.number().default(0),
    whatsapp: z.string().default(''),
    image: z.string().nullable().default(null),
    features: z.array(z.string()).default([]),
    relatedProducts: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, jasa };
