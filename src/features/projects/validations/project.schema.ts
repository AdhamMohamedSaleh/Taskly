import { z } from 'zod';

export const projectIdSchema = z.uuid();

export const projectSummarySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  description: z.string().nullable(),
});

export const projectSchema = projectSummarySchema.extend({
  created_at: z.string(),
});

export const projectsPageSchema = z.object({
  projects: z.array(projectSchema),
  totalCount: z.number().int().nonnegative(),
});

export const projectsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50),
  offset: z.coerce.number().int().min(0),
});

export const pageParamSchema = z.coerce.number().int().positive().catch(1);
