import Link from 'next/link';
import ArrowBackIcon from '@/shared/assets/icons/arrow-back.svg';

export function BackToLoginLink() {
  return (
    <Link
      href="/login"
      className="mx-auto inline-flex w-fit items-center justify-center gap-2 text-body-md text-primary-deep hover:underline"
    >
      <ArrowBackIcon className="h-4 w-4 shrink-0" aria-hidden />
      Back to log in
    </Link>
  );
}
