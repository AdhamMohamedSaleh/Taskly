import TasklyLogoIcon from '@/shared/assets/icons/taskly-logo.svg';
import { cn } from '../utils/cn';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <TasklyLogoIcon className="h-5 w-auto text-primary-deep" aria-hidden />
      <span className="text-h3 text-primary-deep">TASKLY</span>
    </span>
  );
}
