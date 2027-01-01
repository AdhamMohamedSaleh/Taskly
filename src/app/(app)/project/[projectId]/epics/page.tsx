import { redirect } from 'next/navigation';
import { EpicsPageContent } from '@/features/epics/components/epics-page-content';
import { pageParamSchema } from '@/features/projects/validations/project.schema';

type EpicsPageProps = {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function ProjectEpicsPage({
  params,
  searchParams,
}: EpicsPageProps) {
  const { projectId } = await params;
  const { page } = await searchParams;
  const rawPage = Array.isArray(page) ? page[0] : page;
  const currentPage = pageParamSchema.parse(rawPage);
  const pageHref =
    currentPage === 1
      ? `/project/${projectId}/epics`
      : `/project/${projectId}/epics?page=${currentPage}`;

  if (rawPage !== undefined && String(currentPage) !== rawPage) {
    redirect(pageHref);
  }

  return (
    <EpicsPageContent
      key={projectId}
      projectId={projectId}
      page={currentPage}
    />
  );
}