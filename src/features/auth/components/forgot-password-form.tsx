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

const COOLDOWN_KEY = 'taskly-reset-cooldown';

type ResetCooldown = {
  email: string;
  resendCount: number;
  cooldownEndsAt: number;
};

function readCooldown(): ResetCooldown | null {
  const raw = sessionStorage.getItem(COOLDOWN_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as ResetCooldown;
  } catch {
    return null;
  }
}

function writeCooldown(value: ResetCooldown) {
  sessionStorage.setItem(COOLDOWN_KEY, JSON.stringify(value));
}

function secondsUntil(endsAt: number) {
  return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
}

function isCooldownActive(secondsLeft: number) {
  if (secondsLeft > 0) {
    return true;
  }

  const stored = readCooldown();
  return stored !== null && secondsUntil(stored.cooldownEndsAt) > 0;
}

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [resendCount, setResendCount] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    const stored = readCooldown();
    if (stored) {
      setValue('email', stored.email);
      setSent(true);
      setResendCount(stored.resendCount);
      setSecondsLeft(secondsUntil(stored.cooldownEndsAt));
    }
    setHydrated(true);
  }, [setValue]);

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
  const resendLocked = secondsLeft > 0 || resendCount >= MAX_RESENDS;
  const remainingResends = MAX_RESENDS - resendCount;

  async function sendReset(email: string, isResend: boolean) {
    if (isResend && resendCount >= MAX_RESENDS) {
      return;
    }
    
    if (isCooldownActive(secondsLeft)) {
      return;
    }
    setServerError(null);

    try {
      await requestPasswordReset(email);
      const nextResendCount = isResend ? resendCount + 1 : resendCount;
      const cooldownEndsAt = Date.now() + RESEND_WAIT_SECONDS * 1000;

      setSent(true);
      setSecondsLeft(RESEND_WAIT_SECONDS);
      setResendCount(nextResendCount);
      writeCooldown({
        email,
        resendCount: nextResendCount,
        cooldownEndsAt,
      });
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to send a reset link. Please try again.',
      );
    }
  }

  async function onSubmit(values: ForgotPasswordValues) {
    const stored = readCooldown();

    if (
      sent ||
      stored !== null ||
      isCooldownActive(secondsLeft) ||
      busy
    ) {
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
        className="flex flex-col gap-6"
      >
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          disabled={secondsLeft > 0 || resendCount >= MAX_RESENDS}
          {...register('email')}
        />

        {serverError ? (
          <p role="alert" className="text-body-sm text-error">
            {serverError}
          </p>
        ) : null}

{sent ? (
          <Button
            type="button"
            fullWidth
            disabled={busy || resendLocked}
            onClick={() => void onResend()}
          >
            {busy ? 'Sending...' : 'Resend'}
          </Button>
        ) : (
          <Button
          type="submit"
          fullWidth
          disabled={busy || !hydrated || isCooldownActive(secondsLeft)}
        >
          {busy ? 'Sending...' : 'Send Reset Link'}
        </Button>
        )}
      </form>

      {sent ? (
        <div className="flex flex-col gap-3 rounded-sm bg-success-light/30 p-4">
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
          <div className="flex items-center justify-between gap-3">
            <span className="text-caption text-text-secondary">
              Didn&apos;t receive email?
            </span>
            <span className="text-caption text-primary-deep">
              {secondsLeft > 0
                ? `Resend in ${formatMmSs(secondsLeft)}`
                : resendCount >= MAX_RESENDS
                  ? 'No resend attempts left'
                  : `${remainingResends} resend${remainingResends === 1 ? '' : 's'} left`}
            </span>
          </div>
        </div>
      ) : null}

      <BackToLoginLink />
    </div>
  );
}