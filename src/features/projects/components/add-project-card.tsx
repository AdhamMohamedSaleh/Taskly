import Link from 'next/link';
import PlusIcon from '@/shared/assets/icons/plus.svg';

export function AddProjectCard() {
  return (
    <Link
      href="/project/add"
      className="hidden min-h-55 flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border/20 bg-background-alt p-6 text-primary-deep sm:flex"
    >
        <div className='p-3.5 bg-sidebar rounded-xl'>

      <PlusIcon className="h-5 w-5" aria-hidden />
        </div>
      <span className="text-label-md uppercase tracking-[0.55px]">
        Add Project
      </span>
    </Link>
  );
}