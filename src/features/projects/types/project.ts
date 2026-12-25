import type { z } from 'zod';
import type {
  projectSchema,
  projectsPageSchema,
} from '@/features/projects/validations/project.schema';

export type Project = z.infer<typeof projectSchema>;
export type ProjectsPage = z.infer<typeof projectsPageSchema>;
