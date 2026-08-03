import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const header = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/header' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    tagline: z.string().optional(),
    location: z.string().optional(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/skills' }),
  schema: z.object({
    category: z.string(),
    items: z.array(z.string()),
    order: z.number().default(0),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    companyUrl: z.string().optional(),
    role: z.string(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    order: z.number().default(0),
  }),
});

const contacts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/contacts' }),
  schema: z.object({
    label: z.string(),
    value: z.string(),
    href: z.string().optional(),
    icon: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { header, skills, experience, contacts };
