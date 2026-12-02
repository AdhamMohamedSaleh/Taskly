import { SignUpForm } from '@/features/auth/components/sign-up-form';

export default function SignUpPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-8">
      <div className="flex w-full max-w-xl flex-col gap-6 rounded-lg border border-border-light bg-surface p-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-center text-h1 text-primary">
            Create your workspace
          </h1>
          <p className="text-center text-body-md-2 text-text-secondary">
            Join the editorial approach to task management.
          </p>
        </div>
        <SignUpForm />
      </div>
    </main>
  );
}
