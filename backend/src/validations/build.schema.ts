import { z } from 'zod';

export const VisibilityEnum = z.enum(['PRIVATE', 'UNLISTED', 'PUBLIC']);
export const BuildTypeEnum = z.enum(['WARFRAME', 'PRIMARY', 'SECONDARY', 'MELEE']);

export const ModSlotSchema = z.object({
  uniqueName: z.string().min(1),
  name: z.string(),
  rank: z.number().min(0).max(10).optional(),
});

export const BuildComponentsSchema = z
  .object({
    mods: z.array(ModSlotSchema).default([]),
    arcanes: z.array(z.string()).default([]),
    formaCount: z.number().min(0).default(0),
    polarities: z.array(z.string()).default([]),
    helminth: z.string().optional(),
    riven: z.record(z.unknown()).optional(),
  })
  .default({});

export const createBuildSchema = z.object({
  name: z.string().min(1, 'Name is required').max(120, 'Name must be 120 characters or less'),
  description: z.string().max(2000, 'Description must be 2000 characters or less').optional(),
  visibility: VisibilityEnum.default('PRIVATE'),
  type: BuildTypeEnum,
  itemId: z.string().min(1, 'Item ID is required').max(120, 'Item ID must be 120 characters or less'),
  components: BuildComponentsSchema,
});

export const updateBuildSchema = z.object({
  name: z.string().min(1).max(120).optional(),
  description: z.string().max(2000).optional(),
  visibility: VisibilityEnum.optional(),
  type: BuildTypeEnum.optional(),
  itemId: z.string().min(1).max(120).optional(),
  components: BuildComponentsSchema.optional(),
});

export type CreateBuildInput = z.infer<typeof createBuildSchema>;
export type UpdateBuildInput = z.infer<typeof updateBuildSchema>;
export type BuildComponents = z.infer<typeof BuildComponentsSchema>;
export type ModSlot = z.infer<typeof ModSlotSchema>;
