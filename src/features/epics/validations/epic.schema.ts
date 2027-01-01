import { z } from 'zod';

const epicUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().nullish(),
});

export const epicSchema = z.object({
  id: z.string().min(1),
  project_id: z.string(),
  epic_number: z.number(),
  title: z.string(),
  description: z.string().nullish(),
  deadline: z.string().nullish(),
  created_at: z.string(),
  created_by: epicUserSchema.nullable(),
  assignee: epicUserSchema.nullable(),
});

export const epicsPageSchema = z.object({
  epics: z.array(epicSchema),
  totalCount: z.number().int().nonnegative(),
});

export const epicIdSchema = z.uuid();
