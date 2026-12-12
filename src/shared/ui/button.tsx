import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export const buttonVariants = {
  primary:
    'bg-linear-to-r from-brand to-brand-bright text-surface shadow-sm hover:opacity-90',
  secondary: 'bg-surface text-primary border border-border',
  text: 'bg-transparent text-brand',
} as const;

export type ButtonVariant = keyof typeof buttonVariants;

export const buttonBaseClassName =
  'inline-flex cursor-pointer items-center justify-center rounded-lg p-3 text-body-lg disabled:opacity-50';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', fullWidth, type = 'button', ...props },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        buttonBaseClassName,
        buttonVariants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
