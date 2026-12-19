'use client';

import { useEffect, useState } from 'react';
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
import CheckSuccessIcon from '@/shared/assets/icons/check-success.svg';

const RESEND_WAIT_SECONDS = 5 * 60;
const MAX_RESENDS = 3;

function formatMmSs(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [isResending, setIsResending] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const id = window.setInterval(() => {
      setSecondsLeft((value) => (value <= 1 ? 0 : value - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [secondsLeft]);

  const busy = isSubmitting || isResending;
  const cooldownActive = secondsLeft > 0;
  const resendLocked = cooldownActive || resendCount >= MAX_RESENDS;
  const remainingResends = MAX_RESENDS - resendCount;

  async function sendReset(email: string, isResend: boolean) {
    if (isResend && resendCount >= MAX_RESENDS) {
      return;
    }

    if (cooldownActive) {
      return;
    }

    setServerError(null);

    try {
      await requestPasswordReset(email);
      const nextResendCount = isResend ? resendCount + 1 : resendCount;

      setSent(true);
      setSecondsLeft(RESEND_WAIT_SECONDS);
      setResendCount(nextResendCount);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to send a reset link. Please try again.',
      );
    }
  }

  async function onSubmit(values: ForgotPasswordValues) {
    if (sent || cooldownActive || busy) {
      return;
    }

    await sendReset(values.email, false);
  }

  async function onResend() {
    if (resendLocked || busy) {
      return;
    }

    setIsResending(true);
    try {
      await sendReset(getValues('email'), true);
    } finally {
      setIsResending(false);
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-1.5 sm:gap-6"
      >
        <Input
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          disabled={cooldownActive || resendCount >= MAX_RESENDS}
          {...register('email')}
        />

        {serverError ? (
          <p role="alert" className="text-body-sm text-error">
            {serverError}
          </p>
        ) : null}

        {sent ? (
          <div className="flex flex-col gap-3 rounded-lg bg-success-light/30 p-4 max-sm:order-1 sm:order-3">
            <p
              role="status"
              className="flex items-start gap-3 text-body-sm text-text-secondary"
            >
              <CheckSuccessIcon
                className="mt-0.5 h-5 w-5 shrink-0 text-success-deep"
                aria-hidden
              />
              <span>
                If an account exists with this email, we&apos;ve sent a password
                reset link.
              </span>
            </p>
            <div className="flex items-center justify-between gap-3 border-t border-border/15 pt-3">
              <span className="text-caption text-text-secondary">
                Didn&apos;t receive email?
              </span>
              <span className="text-caption text-primary-deep">
                {cooldownActive
                  ? `Resend in ${formatMmSs(secondsLeft)}`
                  : resendCount >= MAX_RESENDS
                    ? 'No resend attempts left'
                    : `${remainingResends} resend${remainingResends === 1 ? '' : 's'} left`}
              </span>
            </div>
          </div>
        ) : null}

        {sent ? (
          <Button
            type="button"
            fullWidth
            disabled={busy || resendLocked}
            onClick={() => void onResend()}
            className="disabled:cursor-not-allowed disabled:bg-text-subtle disabled:bg-none disabled:text-surface disabled:opacity-100 max-sm:order-2 max-sm:mt-2.5"
          >
            {busy ? 'Sending...' : 'Resend'}
          </Button>
        ) : (
          <Button type="submit" fullWidth disabled={busy || cooldownActive}>
            {busy ? 'Sending...' : 'Send Reset Link'}
          </Button>
        )}
      </form>

      <BackToLoginLink />
    </div>
  );
}
