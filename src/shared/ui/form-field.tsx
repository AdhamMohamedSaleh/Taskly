import type { ReactNode } from 'react';
import ExclamationIcon from '@/shared/assets/icons/exclamation.svg';
import { cn } from '@/shared/utils/cn';

export const fieldControlClassName =
  'w-full rounded-lg bg-input p-4 text-body-lg text-text-primary outline-none placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-brand';

type FormFieldProps = {
  id: string;
  label: ReactNode;
  labelHint?: ReactNode;
  layout?: 'stacked' | 'inline';
  error?: string;
  helper?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  labelHint,
  layout = 'stacked',
  error,
  helper,
  footer,
  children,
}: FormFieldProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2',
        layout === 'inline' &&
          'sm:grid sm:grid-cols-[10.75rem_1fr] sm:items-start sm:gap-x-8',
      )}
    >
      <div
        className={cn('flex flex-col gap-1', layout === 'inline' && 'sm:pt-2')}
      >
        <label htmlFor={id} className="text-caption text-text-secondary">
          {label}
        </label>
        {labelHint}
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        {children}
        {error ? (
          <p
            id={`${id}-error`}
            role="alert"
            className="flex items-center gap-1.5 text-body-sm text-error"
          >
            <ExclamationIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {error}
          </p>
        ) : helper ? (
          <p id={`${id}-helper`} className="text-caption-2 text-text-muted">
            {helper}
          </p>
        ) : null}
        {footer}
      </div>
    </div>
  );
}
