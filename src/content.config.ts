import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    categoria: z.enum([
      'robotracer',
      'micromouse',
      'line follower',
      'minisumo',
      'herramienta stream',
      'otros',
    ]),
    fecha: z.string().optional(),
    estado: z.string().optional(),
    destacado: z.boolean().optional(),
    orden: z.number().optional(),
    mock: z.boolean().optional(),
    resultado: z.string().optional(),
    resumen: z.string().optional(),
    image: z.string().optional(),
    image_detail: z.string().optional(),
    video: z.string().optional(),
    repo: z.string().optional(),
    tags: z.array(z.string()).optional(),
    resultados: z
      .array(
        z.object({
          evento: z.string(),
          año: z.string(),
          puesto: z.string(),
        })
      )
      .optional(),
  }),
});

const logros = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/logros' }),
  schema: z.object({
    titulo: z.string(),
    tipo: z.enum(['nacional', 'internacional']),
    año: z.string().optional(),
    lugar: z.string().optional(),
    detalle: z.string().optional(),
    victorias: z.number().optional(),
    revalidado: z.boolean().optional(),
    frase: z.string().optional(),
    orden: z.number().optional(),
  }),
});

export const collections = { projects, logros };
