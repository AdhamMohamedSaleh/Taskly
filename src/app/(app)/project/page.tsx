import Image from 'next/image';
import { ButtonLink } from '@/shared/ui/button-link';
import noProjectsImage from '@/shared/assets/images/no-projects.jpg';

export default function ProjectPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-11 px-6 py-8 text-center">
      <Image
        src={noProjectsImage}
        alt=""
        width={280}
        height={288}
        className="aspect-288/288"
        priority
      />
      <div className="flex max-w-[28%] flex-col gap-4">
        <h1 className="text-display-md text-primary-deep">No Projects</h1>
        <p className="text-h3-2 text-text-secondary">
          You don&apos;t have any projects yet. Start by defining your first
          architectural workspace to begin tracking tasks and epics.
        </p>
      </div>
      <ButtonLink href="/project/add" variant="primary" className="px-6">
  Create New Project
</ButtonLink>
    </div>
  );
}