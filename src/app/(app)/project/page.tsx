import { ProjectsPageContent } from '@/features/projects/components/projects-page-content';
import { pageParamSchema } from '@/features/projects/validations/project.schema';

export default async function ProjectPage({
  searchParams,
}: PageProps<'/project'>) {
  const { page } = await searchParams;

  return (
    <ProjectsPageContent
      page={pageParamSchema.parse(Array.isArray(page) ? page[0] : page)}
    />
  );
}
