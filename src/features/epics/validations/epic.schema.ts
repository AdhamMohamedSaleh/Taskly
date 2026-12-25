import { z } from 'zod';

const epicUserSchema = z.object({
  sub: z.string().min(1),
  name: z.string().nullish(),
  email: z.string().nullish(),
  department: z.string().nullish(),
});

export const epicSchema = z.object({
  id: z.string().min(1),
  epic_id: z.string(),
  title: z.string(),
  description: z.string().nullish(),
  deadline: z.string().nullish(),
  created_at: z.string(),
  created_by: epicUserSchema.nullable(),
  assignee: epicUserSchema.nullable(),
});

export const epicsSchema = z.array(epicSchema);