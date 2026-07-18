import { z } from 'zod';

export const visibilitySchema = z.enum(['PRIVATE', 'UNLISTED', 'PUBLIC']);

export const buildTypeSchema = z.enum(['WARFRAME', 'PRIMARY', 'SECONDARY', 'MELEE']);

export const createBuildSchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(2000).optional(),
  visibility: visibilitySchema.default('PRIVATE'),
  type: buildTypeSchema,
  itemId: z.string().min(1),
  components: z.record(z.unknown()).default({}),
});

export type CreateBuildInput = z.infer<typeof createBuildSchema>;
