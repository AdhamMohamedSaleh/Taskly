'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { PasswordRequirements } from '@/features/auth/components/password-requirements';
import {
  getPasswordErrorMessages,
  signUpSchema,
  type SignUpValues,
} from '@/features/auth/validations/sign-up.schema';
import { signUp } from '@/features/auth/services/sign-up.service';
import EyeOpenIcon from '@/shared/assets/icons/eye-open.svg';
import EyeCloseIcon from '@/shared/assets/icons/eye-close.svg';
import { Button } from '@/shared/ui/button';
import Link from 'next/link';

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const password = useWatch({ control, name: 'password' }) ?? '';

  const passwordErrors = errors.password
    ? getPasswordErrorMessages(password)
    : undefined;

  async function onSubmit(values: SignUpValues) {
    setServerError(null);
    try {
      await signUp(values);
      router.push('/login?registered=1');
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
      className="flex flex-col gap-6"
    >
      <Input
        label="Name"
        autoComplete="name"
        placeholder="Enter your full name"
        helper="3-50 characters, letters only."
        error={errors.name?.message}
        {...register('name')}
      />

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="yourname@company.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="JOB TITLE (OPTIONAL)"
        autoComplete="organization-title"
        placeholder="e.g. Project Manager"
        error={errors.jobTitle?.message}
        {...register('jobTitle')}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-4">
        <div className="order-1 sm:order-0">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Password"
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
        </div>

        <div className="order-3 sm:order-0">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
            rightElement={
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                aria-pressed={showConfirmPassword}
                onClick={() => setShowConfirmPassword((s) => !s)}
                className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-text-muted"
              >
                {showConfirmPassword ? (
                  <EyeCloseIcon className="h-5 w-auto shrink-0" aria-hidden />
                ) : (
                  <EyeOpenIcon className="h-5 w-auto shrink-0" aria-hidden />
                )}
              </button>
            }
          />
        </div>

        <div className="order-2 sm:order-0 sm:col-span-2">
          <PasswordRequirements password={password} />
        </div>
      </div>

      {serverError ? (
        <p role="alert" className="text-body-sm text-error">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} fullWidth>
        {isSubmitting ? 'Creating account...' : 'Create Account'}
      </Button>

      <p className="mt-6 text-center text-body-md-2 text-text-secondary">
        Already have an account?{' '}
        <Link
          href="/login"
          className="font-semibold text-primary-deep hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
