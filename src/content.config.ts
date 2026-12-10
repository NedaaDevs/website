import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    /**
     * Each doc must be flipped to `published: true` after proofreading
     * before it shows up on the site or in the sitemap. Default is false
     * so newly-imported drafts never leak to production.
     */
    published: z.boolean().default(false),
    /** Defaults to the folder: `<locale>/<slug>.md`. */
    locale: z.enum(['en', 'ar', 'ms', 'ur']).optional(),
    last_updated: z.coerce.date().optional(),
    description: z.string().optional(),
    canonical: z.url().optional(),
    hreflang: z
      .array(z.object({ lang: z.string(), href: z.url() }))
      .optional(),
  }),
});

export const collections = { docs };
