import { SignUpForm } from '@/features/auth/components/sign-up-form';

export default function SignUpPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-8 sm:p-4">
      <div className="flex w-full flex-col gap-10 rounded-lg sm:max-w-xl sm:bg-background-alt sm:p-12 sm:shadow-card">
        <div className="flex flex-col gap-2">
          <h1 className="text-center text-h1 text-primary">
            Create your workspace
          </h1>
          <p className="mx-auto text-center text-body-md-2 text-text-secondary max-sm:max-w-2xs">
            Join the editorial approach to task management.
          </p>
        </div>
        <SignUpForm />
      </div>
    </main>
  );
}
