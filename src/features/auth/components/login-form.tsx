'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import {
  loginSchema,
  type LoginValues,
} from '@/features/auth/validations/login.schema';
import { login } from '@/features/auth/services/login.service';
import EyeOpenIcon from '@/shared/assets/icons/eye-open.svg';
import EyeCloseIcon from '@/shared/assets/icons/eye-close.svg';
import CheckSuccessIcon from '@/shared/assets/icons/check-success.svg';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get('registered') === '1';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { rememberMe: false },
  });

  async function onSubmit(values: LoginValues) {
    setServerError(null);
    try {
      await login(values);
      router.push('/project');
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : 'Invalid email or password.',
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
    >
      {registered ? (
        <p
          role="status"
          className="flex items-start gap-3 rounded-lg bg-success-light/30 px-4 py-3 text-body-sm text-text-secondary"
        >
          <CheckSuccessIcon
            className="mt-0.5 h-4 w-4 shrink-0 text-success-deep"
            aria-hidden
          />
          <span>
            Account created. If email confirmation is enabled, check your inbox,
            then log in.
          </span>
        </p>
      ) : null}

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="yourname@company.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        labelRight={
          <Button
            variant="text"
            type="button"
            disabled
            aria-disabled="true"
            className="p-0 text-caption text-primary-deep disabled:cursor-not-allowed disabled:opacity-50 sm:hidden"
          >
            Forgot?
          </Button>
        }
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

      <div className="flex items-center justify-between">
        <label
          htmlFor="rememberMe"
          className="flex cursor-pointer items-center gap-2 text-body-md-2 text-text-secondary"
        >
          <input
            id="rememberMe"
            type="checkbox"
            className="h-4 w-4 accent-brand"
            {...register('rememberMe')}
          />
          Remember Me
        </label>
        <Button
          variant="text"
          type="button"
          disabled
          aria-disabled="true"
          className="hidden p-0 text-body-md text-primary-deep disabled:cursor-not-allowed disabled:opacity-50 sm:inline-flex"
        >
          Forgot Password?
        </Button>
      </div>

      {serverError ? (
        <p role="alert" className="text-body-sm text-error">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} fullWidth>
        {isSubmitting ? 'Logging in...' : 'Log In'}
      </Button>

      <p className="mt-2 border-t border-border/15 pt-8 text-center text-body-md-2 text-text-secondary">
        Don&apos;t have an account?{' '}
        <Link
          href="/sign-up"
          className="font-semibold text-primary-deep hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
