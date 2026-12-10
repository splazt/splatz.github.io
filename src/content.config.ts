import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  // One folder per project: src/content/projects/<slug>/index.md (+ cover image)
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      categories: z.array(z.enum(['Art', 'Research', 'Design', 'Infographics'])).default([]),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      featuredOrder: z.number().optional(),
      // URL path under /projects/ (keeps old Squarespace links working). Defaults to the folder name.
      permalink: z.string().optional(),
      excerpt: z.string().default(''),
      cover: image().optional(),
      draft: z.boolean().default(false),
    }),
});

// Optional Korean version of a project: src/content/projects/<slug>/index.ko.md.
// Date, categories, cover etc. come from the English index.md; only text is overridden.
const projectsKo = defineCollection({
  loader: glob({ pattern: '*/index.ko.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string().optional(),
    excerpt: z.string().optional(),
  }),
});

// about.md (English) and about.ko.md (Korean, optional).
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({ title: z.string() }),
});

export const collections = { projects, projectsKo, pages };
