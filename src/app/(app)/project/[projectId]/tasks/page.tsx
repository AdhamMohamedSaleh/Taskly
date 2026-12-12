type TasksPageProps = {
    params: Promise<{ projectId: string }>;
  };
  
  export default async function ProjectTasksPage({ params }: TasksPageProps) {
    const { projectId } = await params;
  
    return (
      <div className="flex flex-1 flex-col gap-1 p-6 sm:py-2 sm:px-0">
        <h1 className="text-h1 text-primary-deep">Tasks</h1>
        <p className="text-body-lg text-text-secondary">
          Project {projectId} — tasks coming soon.
        </p>
      </div>
    );
  }