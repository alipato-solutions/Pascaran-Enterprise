// Content collections: business facts and copy live in src/data/*.json, not in components.
// Add one collection per repeating section (services, reviews, gallery...), e.g.:
//   const services = defineCollection({ loader: file('src/data/services.json'), schema: z.object({ ... }) });
// https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Real facts from PRODUCT.md, used exactly. Empty string = the client has none; hide that link. */
const site = defineCollection({
  loader: file('src/data/site.json', { parser: (text) => [{ id: 'site', ...JSON.parse(text) }] }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
      image: z.string().default(''), // share image in public/, 1200x630
      favicon: z.string().default(''), // browser icon in public/
    }),
    phone: z.string(),
    email: z.string(),
    address: z.string(),
    facebook: z.string(),
    messenger: z.string(),
    instagram: z.string(),
    whatsapp: z.string(),
    // false = noindex. true = Google may list the site: canonical and structured data are printed too.
    launch: z.boolean().default(false),
  }),
});

export const collections = { site };
