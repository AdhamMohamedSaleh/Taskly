import { EditProjectContent } from '@/features/projects/components/edit-project-content';

type EditPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectEditPage({ params }: EditPageProps) {
  const { projectId } = await params;

  return <EditProjectContent projectId={projectId} />;
}
