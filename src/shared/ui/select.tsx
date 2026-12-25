'use client';

import { useId } from 'react';
import ReactSelect, { type Props } from 'react-select';
import { cn } from '@/shared/utils/cn';

export type SelectOption = { value: string; label: string };

type SelectProps = Omit<
  Props<SelectOption, false>,
  'unstyled' | 'classNames' | 'isMulti'
> & { hasError?: boolean };

export function Select({ hasError, instanceId, ...props }: SelectProps) {
  const generatedId = useId();

  return (
    <ReactSelect<SelectOption, false>
      unstyled
      instanceId={instanceId ?? generatedId}
      menuPlacement="auto"
      components={{ IndicatorSeparator: null }}
      classNames={{
        control: ({ isFocused, isDisabled }) =>
          cn(
            'min-h-14! w-full rounded-lg bg-input px-4 text-body-lg',
            isDisabled ? 'cursor-not-allowed! opacity-60' : 'cursor-pointer!',
            isFocused && 'ring-2 ring-brand',
            hasError && 'ring-2 ring-error',
          ),
        valueContainer: () => 'py-4',
        placeholder: () => 'text-primary-deep',
        singleValue: () => 'text-primary-deep',
        input: () => 'text-text-primary',
        indicatorsContainer: () => 'gap-2',
        dropdownIndicator: () => 'text-text-gray',
        clearIndicator: () => 'text-text-secondary hover:text-error',
        menu: () =>
          'z-20! mt-2 overflow-hidden rounded-lg border border-border/20 bg-surface p-2 shadow-card',
        menuList: () => 'flex flex-col gap-1',
        option: ({ isFocused, isSelected }) =>
          cn(
            'cursor-pointer! rounded-lg px-4 py-3 text-body-md',
            isSelected
              ? 'bg-primary-deep text-surface'
              : isFocused
                ? 'bg-highlight-soft text-text-primary'
                : 'text-text-primary',
          ),
        noOptionsMessage: () => 'px-4 py-3 text-body-md text-text-secondary',
        loadingMessage: () => 'px-4 py-3 text-body-md text-text-secondary',
      }}
      {...props}
    />
  );
}
