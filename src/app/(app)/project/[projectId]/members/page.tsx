type MembersPageProps = {
    params: Promise<{ projectId: string }>;
  };
  
  export default async function ProjectMembersPage({ params }: MembersPageProps) {
    const { projectId } = await params;
  
    return (
      <div className="flex flex-1 flex-col gap-1 p-6 sm:py-2 sm:px-0">
        <h1 className="text-h1 text-primary-deep">Members</h1>
        <p className="text-body-lg text-text-secondary">
          Project {projectId} — members coming soon.
        </p>
      </div>
    );
  }