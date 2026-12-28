import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const lessonId = z.string().regex(/^\d{2}\.\d{2}$/);

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				/** Stable lesson number, e.g. "04.08". Present on lessons only. */
				lesson: lessonId.optional(),
				/** The single question the lesson answers. */
				question: z.string().optional(),
				level: z.enum(['essential', 'intermediate', 'advanced', 'specialization']).optional(),
				minutes: z.number().int().min(1).max(12).optional(),
				tags: z.array(z.string()).default([]),
				synonyms: z.array(z.string()).default([]),
				prerequisites: z.array(lessonId).default([]),
				/** Date facts were last checked. Required for regulation, costs, contracts and taxes. */
				reviewed: z.coerce.date().optional(),
				/** Translations only: fingerprint of the source, written by `npm run stamp`. */
				sourceHash: z.string().optional(),
			}),
		}),
	}),
};
