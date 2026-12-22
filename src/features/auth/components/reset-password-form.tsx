'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { PasswordRequirements } from '@/features/auth/components/password-requirements';
import {
  initRecoverySession,
  updatePasswordFromRecovery,
} from '@/features/auth/services/reset-password.service';
import { ButtonLink } from '@/shared/ui/button-link';
import { BackToLoginLink } from '@/features/auth/components/back-to-login-link';
import {
  getPasswordErrorMessages,
  resetPasswordSchema,
  type ResetPasswordValues,
} from '@/features/auth/validations/reset-password.schema';
import EyeOpenIcon from '@/shared/assets/icons/eye-open.svg';
import EyeCloseIcon from '@/shared/assets/icons/eye-close.svg';
import CheckSuccessIcon from '@/shared/assets/icons/check-success.svg';

const LOGIN_REDIRECT_MS = 3000;

export function ResetPasswordForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);
  const [recoveryStatus, setRecoveryStatus] = useState<
    'checking' | 'ready' | 'invalid'
  >('checking');
  const initialHashRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialHashRef.current === null) {
      initialHashRef.current = window.location.hash;
      if (initialHashRef.current) {
        window.history.replaceState(null, '', '/reset-password');
      }
    }

    let cancelled = false;

    void initRecoverySession(initialHashRef.current).then((ok) => {
      if (!cancelled) {
        setRecoveryStatus(ok ? 'ready' : 'invalid');
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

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

  useEffect(() => {
    if (!updated) {
      return;
    }

    const id = window.setTimeout(() => {
      router.replace('/login');
    }, LOGIN_REDIRECT_MS);

    return () => window.clearTimeout(id);
  }, [updated, router]);

  async function onSubmit(values: ResetPasswordValues) {
    setServerError(null);

    try {
      await updatePasswordFromRecovery(values.password);
      setUpdated(true);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to update password. Please try again.',
      );
    }
  }

  if (updated) {
    return (
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3 rounded-lg bg-success-light/30 p-4">
          <p
            role="status"
            className="flex items-start gap-3 text-body-sm text-text-secondary"
          >
            <CheckSuccessIcon
              className="mt-0.5 h-5 w-5 shrink-0 text-success-deep"
              aria-hidden
            />
            <span>
              Your password has been updated successfully. You can now log in
            </span>
          </p>
        </div>
        <BackToLoginLink />
      </div>
    );
  }

  if (recoveryStatus === 'checking') {
    return <p className="text-body-md text-text-secondary">Loading...</p>;
  }

  if (recoveryStatus === 'invalid') {
    return (
      <div className="flex flex-col gap-6">
        <p role="alert" className="text-body-sm text-error">
          Invalid or expired reset link.
        </p>
        <ButtonLink href="/forgot-password" fullWidth>
          Request a New Link
        </ButtonLink>
        <BackToLoginLink />
      </div>
    );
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
          type={showConfirmPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="Confirm your password"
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

        <PasswordRequirements password={password} />

        {serverError ? (
          <p role="alert" className="text-body-sm text-error">
            {serverError}
          </p>
        ) : null}

        <Button type="submit" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Updating...' : 'Update Password'}
        </Button>
      </form>

      <BackToLoginLink />
    </div>
  );
}
