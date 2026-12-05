import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'text';
  fullWidth?: boolean;
};

const variants = {
  primary:
    'bg-linear-to-r from-brand to-brand-bright text-surface shadow-sm hover:opacity-90',
  secondary: 'bg-surface text-primary border border-border',
  text: 'bg-transparent text-brand',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', fullWidth, type = 'button', ...props },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-lg p-3 text-body-lg',
        'disabled:opacity-50',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
