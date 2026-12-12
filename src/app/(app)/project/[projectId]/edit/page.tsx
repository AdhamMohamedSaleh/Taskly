type EditPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectEditPage({ params }: EditPageProps) {
  const { projectId } = await params;

  return (
    <div className="flex flex-1 flex-col gap-1 p-6 sm:px-0 sm:py-2">
      <h1 className="text-h1 text-primary-deep">Details</h1>
      <p className="text-body-lg text-text-secondary">
        Project {projectId} — project details coming soon.
      </p>
    </div>
  );
}
