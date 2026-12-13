import Link from 'next/link';
import { CreateProjectForm } from '@/features/projects/components/create-project-form';
import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';

export default function AddProjectPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-2 text-label-md-2 uppercase sm:flex"
      >
        <Link
          href="/project"
          className="text-text-secondary/60 hover:text-text-secondary"
        >
          Projects
        </Link>
        <ArrowBreadcrumbIcon
          className="h-1.5 w-1 text-text-secondary"
          aria-hidden
        />
        <span className="text-primary-deep">Add New Project</span>
      </nav>

      <h1 className="hidden text-display-md text-primary-deep sm:block">
        Add New Project
      </h1>

      <CreateProjectForm />
    </div>
  );
}
