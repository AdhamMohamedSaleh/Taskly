'use client';

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn';
import ExclamationIcon from '@/shared/assets/icons/exclamation.svg';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  error?: string | string[];
  helper?: string;
  rightElement?: ReactNode;
  labelRight?: ReactNode;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, helper, id, rightElement, labelRight, ...props },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? props.name ?? generatedId;
    const errorMessages = Array.isArray(error) ? error : error ? [error] : [];
    const hasError = errorMessages.length > 0;

    return (
      <div className="flex w-full flex-col gap-2">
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
              hasError && 'ring-2 ring-error',
              rightElement && 'pr-12',
              className,
            )}
            aria-invalid={hasError}
            aria-describedby={
              hasError
                ? `${inputId}-error`
                : helper
                  ? `${inputId}-helper`
                  : undefined
            }
            {...props}
          />
          {rightElement}
        </div>
        {hasError ? (
          errorMessages.length === 1 ? (
            <p
              id={`${inputId}-error`}
              className="flex items-center gap-1.5 text-body-sm text-error"
              role="alert"
            >
              <ExclamationIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {errorMessages[0]}
            </p>
          ) : (
            <ul
              id={`${inputId}-error`}
              className="flex flex-col gap-1 text-body-sm text-error"
              role="alert"
            >
              {errorMessages.map((message) => (
                <li key={message} className="flex items-center gap-1.5">
                  <ExclamationIcon
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden
                  />
                  {message}
                </li>
              ))}
            </ul>
          )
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
