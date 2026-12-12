import Link from 'next/link';
import { cn } from '../utils/cn';
import {
  buttonBaseClassName,
  buttonVariants,
  type ButtonVariant,
} from './button';

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

export function ButtonLink({
  variant = 'primary',
  fullWidth,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        buttonBaseClassName,
        buttonVariants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  );
}
