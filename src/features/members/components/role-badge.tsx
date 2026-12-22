import { cn } from '@/shared/utils/cn';

const ROLE_STYLES: Record<string, string> = {
  owner: 'bg-primary-deep text-background-alt',
  admin: 'bg-primary-deep text-background-alt',
  member: 'bg-input text-text-secondary',
  viewer: 'bg-highlight-pale text-text-secondary',
};

export function RoleBadge({ role }: { role: string }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-xl px-3 py-1 text-micro uppercase',
        ROLE_STYLES[role.toLowerCase()] ?? ROLE_STYLES.viewer,
      )}
    >
      {role}
    </span>
  );
}
