import type { ComponentType, SVGProps } from 'react';
import EpicsIcon from '@/shared/assets/icons/epics.svg';
import TasksIcon from '@/shared/assets/icons/tasks.svg';
import MembersIcon from '@/shared/assets/icons/members.svg';
import DetailsIcon from '@/shared/assets/icons/details.svg';

export type ProjectNavLink = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconClassName: string;
};

export function getProjectLinks(projectId: string): ProjectNavLink[] {
  return [
    {
      label: 'Tasks',
      href: `/project/${projectId}/tasks`,
      icon: TasksIcon,
      iconClassName: 'h-3.75 w-5',
    },
    {
      label: 'Members',
      href: `/project/${projectId}/members`,
      icon: MembersIcon,
      iconClassName: 'h-4 w-5.5',
    },
    {
      label: 'Epics',
      href: `/project/${projectId}/epics`,
      icon: EpicsIcon,
      iconClassName: 'h-4.5 w-5',
    },
    {
      label: 'Details',
      href: `/project/${projectId}/edit`,
      icon: DetailsIcon,
      iconClassName: 'h-5 w-5',
    },
  ];
}
