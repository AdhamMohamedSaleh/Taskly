import { z } from 'zod';
import {
  getFailedPasswordRules,
  passwordValidationRules,
} from '@/features/auth/lib/password-rules';

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Name is required')
      .min(3, 'Name must be at least 3 characters')
      .max(50, 'Name must be at most 50 characters')
      .regex(
        /^\p{L}+(?: \p{L}+)*$/u,
        'Name can only contain letters and single spaces',
      ),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required')
      .email('Enter a valid email'),
    password: z
      .string()
      .min(1, 'Password is required')
      .superRefine((value, ctx) => {
        for (const rule of passwordValidationRules) {
          if (!rule.test(value)) {
            ctx.addIssue({
              code: 'custom',
              message: rule.label,
            });
          }
        }
      }),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
    jobTitle: z.string().trim().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type SignUpValues = z.infer<typeof signUpSchema>;

export function getPasswordErrorMessages(password: string): string[] {
  return getFailedPasswordRules(password).map((rule) => rule.label);
}
