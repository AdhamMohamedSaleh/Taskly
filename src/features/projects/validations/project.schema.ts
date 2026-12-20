import { z } from 'zod';

export const projectIdSchema = z.uuid();

export const projectSummarySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  description: z.string().nullable(),
});
