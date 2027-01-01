import type { z } from 'zod';
import type { epicSchema } from '@/features/epics/validations/epic.schema';

export type Epic = z.infer<typeof epicSchema>;
