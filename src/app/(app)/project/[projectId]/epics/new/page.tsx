import { CreateEpicContent } from '@/features/epics/components/create-epic-content';

type NewEpicPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function NewEpicPage({ params }: NewEpicPageProps) {
  const { projectId } = await params;

  return <CreateEpicContent projectId={projectId} />;
}
