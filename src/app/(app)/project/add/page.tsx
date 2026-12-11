import Link from 'next/link';
import { CreateProjectForm } from '@/features/projects/components/create-project-form';

export default function AddProjectPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 px-6 py-8 sm:px-10">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-label-md-2 uppercase"
      >
        <Link
          href="/project"
          className="text-text-secondary/60 hover:text-text-secondary"
        >
          Projects
        </Link>
        <span className="text-text-secondary/60" aria-hidden>
          &gt;
        </span>
        <span className="text-primary-deep">Add New Project</span>
      </nav>

      <h1 className="text-display-md text-primary-deep">Add New Project</h1>

      <CreateProjectForm />
    </div>
  );
}