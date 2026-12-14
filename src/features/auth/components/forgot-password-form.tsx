'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from '@/features/auth/validations/forgot-password.schema';
import { requestPasswordReset } from '@/features/auth/services/forgot-password.service';
import { BackToLoginLink } from '@/features/auth/components/back-to-login-link';

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  async function onSubmit(values: ForgotPasswordValues) {
    setServerError(null);

    try {
      await requestPasswordReset(values.email);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to send a reset link. Please try again.',
      );
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6"
      >
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register('email')}
        />

        {serverError ? (
          <p role="alert" className="text-body-sm text-error">
            {serverError}
          </p>
        ) : null}

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>

      <BackToLoginLink />
    </div>
  );
}