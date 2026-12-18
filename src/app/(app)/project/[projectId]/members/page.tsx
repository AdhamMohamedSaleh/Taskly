import { ProjectMembersContent } from '@/features/members/components/project-members-content';

type MembersPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectMembersPage({ params }: MembersPageProps) {
  const { projectId } = await params;

  return <ProjectMembersContent projectId={projectId} />;
}
