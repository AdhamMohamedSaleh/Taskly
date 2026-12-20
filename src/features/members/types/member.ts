import type { z } from 'zod';
import type { projectMemberSchema } from '@/features/members/validations/project-member.schema';

export type ProjectMember = z.infer<typeof projectMemberSchema>;
