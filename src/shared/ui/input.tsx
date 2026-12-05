import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helper?: string;
  rightElement?: ReactNode;
  labelRight?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, helper, id, rightElement, labelRight, ...props },
    ref,
  ) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex w-full flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor={inputId} className="text-caption text-text-slate">
            {label}
          </label>
          {labelRight}
        </div>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-lg bg-input p-4 text-body-lg text-text-primary outline-none',
              'placeholder:text-text-muted',
              'focus-visible:ring-2 focus-visible:ring-brand',
              error && 'ring-2 ring-error',
              rightElement && 'pr-12',
              className,
            )}
            aria-invalid={Boolean(error)}
            aria-describedby={
              error
                ? `${inputId}-error`
                : helper
                  ? `${inputId}-helper`
                  : undefined
            }

            {...props}
          />
          {rightElement}
        </div>
        {error ? (
          <p
            id={`${inputId}-error`}
            className="text-body-sm text-error"
            role="alert"
          >
            {error}
          </p>
        ) : helper ? (
          <p id={`${inputId}-helper`} className="text-caption-2 text-border">
            {helper}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
