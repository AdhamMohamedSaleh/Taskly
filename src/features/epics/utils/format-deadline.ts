import { formatCreatedAt } from '@/features/projects/utils/format-created-at';

export function formatDeadline(deadline: string) {
  return formatCreatedAt(`${deadline.slice(0, 10)}T00:00:00`);
}
