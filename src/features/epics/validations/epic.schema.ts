import { z } from 'zod';

export const epicSchema = z.object({
  id: z.string().min(1),
  project_id: z.string(),
  epic_number: z.number(),
  title: z.string(),
  description: z.string().nullish(),
  deadline: z.string().nullish(),
  created_at: z.string(),
  created_by: z.string().nullish(),
  assignee_id: z.string().nullish(),
});

export const epicsSchema = z.array(epicSchema);
