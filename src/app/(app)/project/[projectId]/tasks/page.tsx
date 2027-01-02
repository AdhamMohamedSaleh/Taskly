import { TasksPageContent } from '@/features/tasks/components/tasks-page-content';

type TasksPageProps = {
  params: Promise<{ projectId: string }>;
};

export default async function ProjectTasksPage({ params }: TasksPageProps) {
  const { projectId } = await params;

  return <TasksPageContent key={projectId} projectId={projectId} />;
}
