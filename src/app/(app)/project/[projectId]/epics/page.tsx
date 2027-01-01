import { EpicsPageContent } from '@/features/epics/components/epics-page-content';

type EpicsPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectEpicsPage({ params }: EpicsPageProps) {
  const { projectId } = await params;

  return <EpicsPageContent key={projectId} projectId={projectId} />;
}
