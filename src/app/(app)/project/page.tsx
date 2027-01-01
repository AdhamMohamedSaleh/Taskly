import { redirect } from 'next/navigation';
import { ProjectsPageContent } from '@/features/projects/components/projects-page-content';
import { pageParamSchema } from '@/features/projects/validations/project.schema';

export default async function ProjectPage({
  searchParams,
}: PageProps<'/project'>) {
  const { page } = await searchParams;
  const rawPage = Array.isArray(page) ? page[0] : page;
  const currentPage = pageParamSchema.parse(rawPage);

  if (rawPage !== undefined && String(currentPage) !== rawPage) {
    redirect(currentPage === 1 ? '/project' : `/project?page=${currentPage}`);
  }

  return <ProjectsPageContent page={currentPage} />;
}
