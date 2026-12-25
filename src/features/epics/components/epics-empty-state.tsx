import Image from 'next/image';
import { ButtonLink } from '@/shared/ui/button-link';
import noEpicsImage from '@/shared/assets/images/no-epics.png';
import ThunderIcon from '@/shared/assets/icons/thunder.svg';

export function EpicsEmptyState({ projectId }: { projectId: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-9 px-6 py-8 text-center">
      <Image
        src={noEpicsImage}
        alt=""
        width={188}
        height={188}
        className="size-56"
        priority
      />
      <div className="flex max-w-100 flex-col items-center gap-3">
        <h1 className="max-w-sm text-h1 text-primary-deep">
          No epics in this project yet.
        </h1>
        <p className="text-h3-2 text-text-secondary">
          Break down your large project into manageable epics to track progress
          better and maintain architectural clarity.
        </p>
      </div>
      <ButtonLink
        href={`/project/${projectId}/epics/new`}
        variant="primary"
        className="gap-3 px-8"
      >
        <ThunderIcon className="h-4 w-3.5" aria-hidden />
        Create First Epic
      </ButtonLink>
    </div>
  );
}