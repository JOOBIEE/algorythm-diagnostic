import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { categories } from './data/categories'
import { workCategories, relationships } from './data/work'

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(220),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(categories),
    draft: z.boolean().default(false),
  }),
})

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        clientName: z.string().optional(),

        // Publication and visibility
        status: z.enum(['draft', 'published']).default('draft'),
        listed: z.boolean().default(true),
        featured: z.boolean().default(false),
        confidential: z.boolean().default(false),
        order: z.number().default(100),

        // Classification. Everything is optional: add only what is verified.
        categories: z.array(z.enum(workCategories)).default([]),
        industry: z.string().optional(),
        year: z.number().int().min(2000).max(2100).optional(),
        relationship: z.enum(relationships).optional(),
        founderContribution: z.string().optional(),
        collaborators: z.array(z.string()).default([]),

        // Case study content. Sections without content are simply not shown.
        shortDescription: z.string().max(240).optional(),
        overview: z.string().optional(),
        challenge: z.string().optional(),
        approach: z.string().optional(),
        deliverables: z.array(z.string()).default([]),
        initiatives: z.array(z.string()).default([]),
        stack: z.array(z.string()).default([]),

        // Images. Store files in src/assets/work/<slug>/ and point to them relatively.
        logo: image().optional(),
        logoMono: image().optional(),
        thumbnail: image().optional(),
        featuredImage: z.object({ src: image(), alt: z.string() }).optional(),
        gallery: z
          .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
          .default([]),

        // Slugs of related projects (the file names without .md)
        related: z.array(z.string()).default([]),
      })
      .refine((d) => d.status !== 'published' || d.relationship !== undefined, {
        message:
          'A published project must state its relationship (for example "Direct Engagement") so attribution is always accurate.',
        path: ['relationship'],
      }),
})

export const collections = { insights, work }