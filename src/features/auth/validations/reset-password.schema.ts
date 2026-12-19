import { z } from 'zod';
import {
  getFailedPasswordRules,
  passwordValidationRules,
} from '@/features/auth/lib/password-rules';

export const resetPasswordSchema = z
  .object({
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
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

export function getPasswordErrorMessages(password: string): string[] {
  return getFailedPasswordRules(password).map((rule) => rule.label);
}
