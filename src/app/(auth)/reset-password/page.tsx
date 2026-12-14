import { ResetPasswordForm } from '@/features/auth/components/reset-password-form';

export default function ResetPasswordPage() {
  return (
    <main className="flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:px-6 sm:py-8">
      <div className="flex w-full flex-col gap-9 rounded-2xl bg-surface px-6 py-8 sm:max-w-md sm:rounded-lg sm:bg-background-alt sm:p-10 sm:shadow-card">
        <div className="flex flex-col gap-2 max-sm:text-center">
          <h1 className="text-h2 text-primary-deep">
            Create a New Password
          </h1>
          <p className="text-body-md-2 text-text-secondary">
            Create a new, strong password to secure your workstation access.
          </p>
        </div>
        <ResetPasswordForm />
      </div>
    </main>
  );
}