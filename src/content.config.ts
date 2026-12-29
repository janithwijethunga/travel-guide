import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/guides' }),
  schema: z
    .object({
      title: z.string().max(70),
      description: z.string().min(50).max(160),
      region: z.enum(['Whole island', 'Colombo and west', 'Hill country', 'South coast', 'East coast', 'North', 'Cultural Triangle']),
      published: z.coerce.date(),
      lastChecked: z.coerce.date(),
      /** The direct answer, shown at the top of the guide. */
      answer: z.string(),
      /** Optional route diagram, one entry for each part of the journey. */
      route: z
        .array(z.object({ from: z.string(), to: z.string(), by: z.enum(['train', 'bus', 'car', 'walk']) }))
        .min(1)
        .optional(),
      /** Set to true once you have checked every fact yourself. Until then search engines are asked to skip it. */
      verified: z.boolean().default(false),
      sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
    })
    .refine((g) => g.lastChecked >= g.published, { message: 'lastChecked cannot be before published' }),
});

export const collections = { guides };
