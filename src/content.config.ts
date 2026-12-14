import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const papers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number(),
    date: z.coerce.date(),
    category: z.enum(['Conference', 'Journal', 'Workshop', 'Preprint']).default('Conference'),
    featured: z.boolean().default(false),
    award: z.string().optional(),
    tldr: z.string(),
    abstract: z.string(),
    tags: z.array(z.string()).default([]),
    links: z
      .object({
        pdf: z.string().optional(),
        arxiv: z.string().optional(),
        code: z.string().optional(),
        slides: z.string().optional(),
        video: z.string().optional(),
      })
      .default({}),
    bibtex: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    status: z.enum(['Active', 'Maintained', 'Archived']).default('Active'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    language: z.string().optional(),
    tags: z.array(z.string()).default([]),
    repo: z.string().optional(),
    demo: z.string().optional(),
    paperSlug: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['Research', 'Engineering', 'Notes', 'Guide']).default('Notes'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { papers, projects, blog };
