import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-start justify-center lg:mt-16">
      <div className="flex w-full flex-col gap-8 rounded-lg sm:max-w-md sm:bg-background-alt sm:p-10 sm:shadow-card">
        <div className="flex flex-col gap-2">
          <h1 className="text-h1 text-primary-deep">Forgot password?</h1>
          <p className="text-body-md-2 text-text-secondary">
            No worries, we&apos;ll send you reset instructions.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </main>
  );
}