import { redirect } from 'next/navigation';
import { EpicsPageContent } from '@/features/epics/components/epics-page-content';
import { pageParamSchema } from '@/features/projects/validations/project.schema';

type EpicsPageProps = {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ page?: string | string[]; epic?: string | string[] }>;
};

export default async function ProjectEpicsPage({
  params,
  searchParams,
}: EpicsPageProps) {
  const { projectId } = await params;
  const { page, epic } = await searchParams;
  const rawPage = Array.isArray(page) ? page[0] : page;
  const rawEpic = Array.isArray(epic) ? epic[0] : epic;
  const currentPage = pageParamSchema.parse(rawPage);
  const pageParams = new URLSearchParams();
  if (currentPage > 1) {
    pageParams.set('page', String(currentPage));
  }
  if (rawEpic) {
    pageParams.set('epic', rawEpic);
  }
  const pageQuery = pageParams.toString();
  const pageHref = pageQuery
    ? `/project/${projectId}/epics?${pageQuery}`
    : `/project/${projectId}/epics`;

  if (rawPage !== undefined && String(currentPage) !== rawPage) {
    redirect(pageHref);
  }

  return (
    <EpicsPageContent
      key={projectId}
      projectId={projectId}
      page={currentPage}
      epicId={rawEpic ?? null}
    />
  );
}
