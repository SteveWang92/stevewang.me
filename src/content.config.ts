import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One entry per project card. The file name is the card's `id` anchor on /projects/,
// which the home page links to.
const projects = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    category: z.string(),
    status: z.string(),
    featured: z.object({
      summary: z.string(),
      linkLabel: z.string(),
    }),
    sections: z.array(z.object({ heading: z.string(), body: z.string() })),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    screenshots: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
      .default([]),
    shipped: z
      .object({ version: z.string(), date: z.coerce.date(), note: z.string() })
      .optional(),
  }),
});

export const collections = { projects };
