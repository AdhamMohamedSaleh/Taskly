import { z } from 'zod';

export const MEMBER_ROLES = ['owner', 'admin', 'member', 'viewer'] as const;

export const projectMemberSchema = z.object({
  id: z.string().min(1),
  user_id: z.string().min(1),
  role: z.string().toLowerCase().pipe(z.enum(MEMBER_ROLES)),
  email: z.string().nullable(),
  name: z.string().nullable(),
});

export const projectMembersSchema = z.array(projectMemberSchema);
