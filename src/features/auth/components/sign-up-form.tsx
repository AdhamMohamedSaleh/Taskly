'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { PasswordRequirements } from '@/features/auth/components/password-requirements';
import {
  signUpSchema,
  type SignUpValues,
} from '@/features/auth/validations/sign-up.schema';
import { signUp } from '@/features/auth/services/sign-up.service';
import EyeOpenIcon from '@/shared/assets/icons/eye-open.svg';
import EyeCloseIcon from '@/shared/assets/icons/eye-close.svg';

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const password = watch('password') ?? '';

  async function onSubmit(values: SignUpValues) {
    setServerError(null);
    try {
      await signUp(values);
      // TODO: redirect after the group confirms the target (/login vs Projects)
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : 'Registration failed',
      );
    }
  }
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4"
    >
      <Input
        label="Full name"
        autoComplete="name"
        placeholder="Enter your full name"
        error={errors.name?.message}
        {...register('name')}
      />

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        {...register('password')}
        rightElement={
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((s) => !s)}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-text-muted"
          >
            {showPassword ? (
              <EyeCloseIcon className="h-5 w-auto shrink-0" aria-hidden />
            ) : (
              <EyeOpenIcon className="h-5 w-auto shrink-0" aria-hidden />
            )}
          </button>
        }
      />

      <PasswordRequirements password={password} />

      <Input
        label="Confirm password"
        type={showConfirmPassword ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder="Confirm your password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
        rightElement={
          <button
            type="button"
            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showConfirmPassword}
            onClick={() => setShowConfirmPassword((s) => !s)}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-text-muted"
          >
            {showConfirmPassword ? (
              <EyeCloseIcon className="h-5 w-auto shrink-0" aria-hidden />
            ) : (
              <EyeOpenIcon className="h-5 w-auto shrink-0" aria-hidden />
            )}
          </button>
        }
      />

      <Input
        label="Job title"
        autoComplete="organization-title"
        placeholder="Enter your job title"
        error={errors.jobTitle?.message}
        {...register('jobTitle')}
      />

      {serverError ? (
        <p role="alert" className="text-body-sm text-error">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-brand p-4 text-body-lg text-surface disabled:opacity-50"
      >
        {isSubmitting ? 'Creating account...' : 'Sign up'}
      </button>
    </form>
  );
}
