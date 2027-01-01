import type { z } from 'zod';
import type {
  epicSchema,
  epicsPageSchema,
} from '@/features/epics/validations/epic.schema';

export type Epic = z.infer<typeof epicSchema>;
export type EpicsPage = z.infer<typeof epicsPageSchema>;
