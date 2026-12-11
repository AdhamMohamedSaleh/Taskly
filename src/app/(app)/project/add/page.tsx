import { CreateProjectForm } from '@/features/projects/components/create-project-form';

export default function AddProjectPage() {
  return (
    <div className="flex flex-1 flex-col gap-8 px-6 py-8 sm:px-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-h1 text-primary-deep">Create New Project</h1>
        <p className="text-body-lg text-text-secondary">
          Add a title and optional description to start your workspace.
        </p>
      </div>
      <CreateProjectForm />
    </div>
  );
}