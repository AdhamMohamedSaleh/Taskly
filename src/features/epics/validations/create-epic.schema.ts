import { z } from 'zod';
import {
  getTodayDateString,
  getTodayDateStringAtOffset,
} from '@/shared/utils/get-today-date-string';

const PAST_DEADLINE_MESSAGE = 'Deadline cannot be before today';

const epicFieldsSchema = z.object({
  title: z.string().trim().min(3, 'Title is required (minimum 3 characters)'),
  description: z
    .string()
    .trim()
    .max(500, 'Description must be at most 500 characters')
    .optional()
    .or(z.literal('')),
  assigneeId: z.union([z.literal(''), z.uuid('Invalid assignee')]),
  deadline: z.union([z.literal(''), z.iso.date('Enter a valid date')]),
});

export const createEpicSchema = epicFieldsSchema.extend({
  deadline: epicFieldsSchema.shape.deadline.refine(
    (value) => value === '' || value >= getTodayDateString(),
    PAST_DEADLINE_MESSAGE,
  ),
});

export const createEpicRequestSchema = epicFieldsSchema
  .extend({ timezoneOffset: z.number().int().min(-840).max(720) })
  .refine(
    ({ deadline, timezoneOffset }) =>
      deadline === '' || deadline >= getTodayDateStringAtOffset(timezoneOffset),
    { message: PAST_DEADLINE_MESSAGE, path: ['deadline'] },
  );

export type CreateEpicValues = z.infer<typeof createEpicSchema>;
