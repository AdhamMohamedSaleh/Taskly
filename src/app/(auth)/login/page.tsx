import { Suspense } from 'react';
import { LoginForm } from '@/features/auth/components/login-form';

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-8 sm:p-4">
      <div className="flex w-full flex-col gap-10 rounded-lg sm:max-w-120 sm:bg-background-alt sm:p-12 sm:shadow-card">
        <div className="flex flex-col gap-2">
          <h1 className="text-center text-h2 text-primary sm:text-h1">
            Welcome Back
          </h1>
          <p className="mx-auto text-center text-body-md-2 text-text-slate max-sm:max-w-2xs">
            Please enter your details to access your workspace
          </p>
        </div>
        <Suspense
          fallback={
            <p className="text-center text-body-md text-text-secondary">
              Loading...
            </p>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
