'use client';

import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { PasswordRequirements } from '@/features/auth/components/password-requirements';
import { BackToLoginLink } from '@/features/auth/components/back-to-login-link';
import {
  getPasswordErrorMessages,
  resetPasswordSchema,
  type ResetPasswordValues,
} from '@/features/auth/validations/reset-password.schema';
import EyeOpenIcon from '@/shared/assets/icons/eye-open.svg';
import EyeCloseIcon from '@/shared/assets/icons/eye-close.svg';

export function ResetPasswordForm() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const password = useWatch({ control, name: 'password' }) ?? '';
  const passwordErrors = errors.password
    ? getPasswordErrorMessages(password)
    : undefined;

  async function onSubmit(_values: ResetPasswordValues) {
    // API comes in a later commit.
  }

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6"
      >
        <Input
          label="New Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Enter a new password"
          error={passwordErrors}
          {...register('password')}
          rightElement={
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((s) => !s)}
              className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-text-muted"
            >
              {showPassword ? (
                <EyeCloseIcon className="h-5 w-auto shrink-0" aria-hidden />
              ) : (
                <EyeOpenIcon className="h-5 w-auto shrink-0" aria-hidden />
              )}
            </button>
          }
        />

        <Input
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <PasswordRequirements password={password} />

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Updating...' : 'Update Password'}
        </Button>
      </form>

      <BackToLoginLink />
    </div>
  );
}