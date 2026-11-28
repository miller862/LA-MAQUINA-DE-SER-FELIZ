import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = {
  postId: z.string(),
  lang:   z.enum(['es', 'en']),
  title:  z.string(),
  date:   z.string(),
  draft:  z.boolean().default(false),
};

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    ...common,
    description: z.string(),
    tags:        z.array(z.string()),
    cover:       z.string().optional(),
    coverAlt:    z.string().optional(),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/proyectos' }),
  schema: z.object({
    ...common,
    order:     z.number(),
    featured:  z.boolean().default(false),
    tipo:      z.string(),
    nombre:    z.string().optional(),
    summary:   z.string(),
    problema:  z.string(),
    enfoque:   z.string(),
    stack:     z.array(z.string()),
    tecnicas:  z.array(z.string()),
    resultado: z.string(),
    repo:      z.string().url().optional(),
    demo:      z.string().url().optional(),
    notebook:  z.string().optional(),
    cover:     z.string(),
    coverAlt:  z.string(),
  }),
});

// La genera scripts/ipynb-to-md.mjs a partir de notebooks/*.ipynb (no se versiona)
const notebooks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notebooks' }),
  schema: z.object({ notebook: z.string(), lang: z.enum(['es', 'en']) }),
});

export const collections = { blog, proyectos, notebooks };
