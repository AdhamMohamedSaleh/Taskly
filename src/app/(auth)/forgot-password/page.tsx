import { ForgotPasswordForm } from '@/features/auth/components/forgot-password-form';

export default function ForgotPasswordPage() {
  return (
    <main className="flex flex-1 items-start justify-center px-4 py-6 sm:px-6 lg:mt-16">
      <div className="flex w-full flex-col gap-8 rounded-2xl bg-surface px-6 py-8 sm:max-w-md sm:rounded-lg sm:bg-background-alt sm:p-10 sm:shadow-card">
        <div className="flex flex-col gap-2 text-center sm:text-left">
          <h1 className="text-h2 text-primary-deep sm:text-h1">
            Forgot password?
          </h1>
          <p className="mx-auto max-w-56 text-body-md-2 text-text-secondary sm:mx-0 sm:max-w-none">
            No worries, we&apos;ll send you reset instructions.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
