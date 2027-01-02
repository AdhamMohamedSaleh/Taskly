import Link from 'next/link';
import PlusIcon from '@/shared/assets/icons/plus.svg';

export function AddProjectCard() {
  return (
    <Link
      href="/project/add"
      className="hidden min-h-55 flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border/20 bg-background-alt p-6 text-primary-deep sm:flex"
    >
      <div className="rounded-xl bg-sidebar p-3.5">
        <PlusIcon className="h-5 w-5 text-primary-deep" aria-hidden />
      </div>
      <span className="text-label-md tracking-[0.55px] uppercase">
        Add Project
      </span>
    </Link>
  );
}
