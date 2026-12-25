import { z } from 'zod';
import { getTodayDateString } from '@/shared/utils/get-today-date-string';

export const createEpicRequestSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title is required (minimum 3 characters)'),
  description: z
    .string()
    .trim()
    .max(500, 'Description must be at most 500 characters')
    .optional()
    .or(z.literal('')),
  assigneeId: z.union([z.literal(''), z.uuid('Invalid assignee')]),
  deadline: z.union([z.literal(''), z.iso.date('Enter a valid date')]),
});

export const createEpicSchema = createEpicRequestSchema.extend({
  deadline: createEpicRequestSchema.shape.deadline.refine(
    (value) => value === '' || value >= getTodayDateString(),
    'Deadline cannot be before today',
  ),
});

export type CreateEpicValues = z.infer<typeof createEpicSchema>;