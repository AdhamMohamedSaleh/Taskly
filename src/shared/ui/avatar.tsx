import { cn } from '../utils/cn';
import { getInitials } from '../utils/get-initials';

const variants = {
  light: 'size-12 rounded-xl bg-highlight text-label-md text-primary-deep',
  dark: 'size-10 rounded-xl bg-primary-deep text-label-lg text-surface shadow-[0_1px_2px_rgb(0_0_0/0.05)] sm:rounded-lg',
} as const;

type AvatarProps = {
  name: string;
  variant?: keyof typeof variants;
  className?: string;
};

export function Avatar({ name, variant = 'light', className }: AvatarProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'flex shrink-0 items-center justify-center',
        variants[variant],
        className,
      )}
    >
      {getInitials(name) || '?'}
    </div>
  );
}
