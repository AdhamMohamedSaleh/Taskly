'use client';

import { useId, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/shared/ui/button';
import { ButtonLink } from '@/shared/ui/button-link';
import { FormField, fieldControlClassName } from '@/shared/ui/form-field';
import { Select, type SelectOption } from '@/shared/ui/select';
import {
  createEpicSchema,
  type CreateEpicValues,
} from '@/features/epics/validations/create-epic.schema';
import { createEpic } from '@/features/epics/services/create-epic.service';
import { useProjectMembers } from '@/features/members/hooks/use-project-members';
import { getTodayDateString } from '@/shared/utils/get-today-date-string';
import { cn } from '@/shared/utils/cn';

type CreateEpicFormProps = {
  projectId: string;
};

export function CreateEpicForm({ projectId }: CreateEpicFormProps) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const assigneeId = `${baseId}-assignee`;
  const deadlineId = `${baseId}-deadline`;

  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const { state: membersState, reload: reloadMembers } =
    useProjectMembers(projectId);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateEpicValues>({
    resolver: zodResolver(createEpicSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      title: '',
      description: '',
      assigneeId: '',
      deadline: '',
    },
  });

  const descriptionLength =
    (useWatch({ control, name: 'description' }) ?? '').length;

  const memberOptions: SelectOption[] =
    membersState.status === 'success'
      ? membersState.members.map((member) => ({
        value: member.user_id,
          label: member.name?.trim() || member.email || 'Unknown member',
        }))
      : [];

  const assigneeDisabled =
    membersState.status !== 'success' || memberOptions.length === 0;

  const assigneePlaceholder =
    membersState.status === 'loading'
      ? 'Loading members...'
      : membersState.status === 'error'
        ? 'Unable to load members'
        : memberOptions.length === 0
          ? 'No members available'
          : 'Select a member...';

  async function onSubmit(values: CreateEpicValues) {
    setServerError(null);
    try {
      await createEpic(projectId, values);
      toast.success('Epic created successfully');
      router.push(`/project/${projectId}/epics`);
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Failed to create epic. Please try again.',
      );
    }
  }

  return (
    <div className="rounded-lg border-border/10 bg-background-alt sm:border sm:p-8 sm:shadow-card">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-6 sm:gap-8"
      >
        <FormField
          id={titleId}
          layout="inline"
          label={
            <span className="uppercase tracking-[1.1px]">
              Title <span className="text-error">*</span>
            </span>
          }
          error={errors.title?.message}
        >
          <input
            id={titleId}
            type="text"
            placeholder="e.g. Structural Foundation Phase"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? `${titleId}-error` : undefined}
            className={cn(
              fieldControlClassName,
              errors.title && 'ring-2 ring-error',
            )}
            {...register('title')}
          />
        </FormField>

        <FormField
          id={descriptionId}
          layout="inline"
          label="Description"
          labelHint={
            <span className="hidden text-caption-2 text-text-slate/60 sm:block">
              Optional
            </span>
          }
          error={errors.description?.message}
          footer={
            <p className="self-end text-caption text-text-slate">
              {descriptionLength} / 500 characters
            </p>
          }
        >
          <textarea
            id={descriptionId}
            rows={4}
            maxLength={500}
            placeholder="Describe the scope and objectives of this epic..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? `${descriptionId}-error` : undefined
            }
            className={cn(
              fieldControlClassName,
              'resize-y',
              errors.description && 'ring-2 ring-error',
            )}
            {...register('description')}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          <FormField
            id={assigneeId}
            label="Assignee"
            error={errors.assigneeId?.message}
            footer={
              membersState.status === 'error' ? (
                <p role="alert" className="text-body-sm text-error">
                  Unable to load project members.{' '}
                  <button
                    type="button"
                    onClick={reloadMembers}
                    className="cursor-pointer underline"
                  >
                    Try again
                  </button>
                </p>
              ) : null
            }
          >
            <Controller
              control={control}
              name="assigneeId"
              render={({ field }) => (
                <Select
                  inputId={assigneeId}
                  options={memberOptions}
                  value={
                    memberOptions.find(
                      (option) => option.value === field.value,
                    ) ?? null
                  }
                  onChange={(option) => field.onChange(option?.value ?? '')}
                  onBlur={field.onBlur}
                  placeholder={assigneePlaceholder}
                  isLoading={membersState.status === 'loading'}
                  isDisabled={assigneeDisabled}
                  isClearable
                  isSearchable={false}
                  hasError={Boolean(errors.assigneeId)}
                />
              )}
            />
          </FormField>

          <FormField
            id={deadlineId}
            label="Deadline"
            error={errors.deadline?.message}
          >
            <input
              id={deadlineId}
              type="date"
              min={getTodayDateString()}
              suppressHydrationWarning
              aria-invalid={Boolean(errors.deadline)}
              aria-describedby={
                errors.deadline ? `${deadlineId}-error` : undefined
              }
              onClick={(event) => event.currentTarget.showPicker()}
              className={cn(
                fieldControlClassName,
                'h-14 cursor-pointer [&::-webkit-calendar-picker-indicator]:cursor-pointer',
                errors.deadline && 'ring-2 ring-error',
              )}
              {...register('deadline')}
            />
          </FormField>
        </div>

        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-end sm:border-t sm:border-border/20 sm:pt-8">
          <ButtonLink
            href={`/project/${projectId}/epics`}
            variant="text"
            className="px-6 text-label-lg text-primary-deep sm:text-label-md sm:text-text-slate"
          >
            Cancel
          </ButtonLink>
          <Button
            type="submit"
            disabled={isSubmitting}
            variant="primary"
            className="px-8 max-sm:w-full text-label-md"
          >
            {isSubmitting ? 'Creating...' : 'Create Epic'}
          </Button>
        </div>

        {serverError ? (
          <p role="alert" className="text-center text-body-sm text-error">
            {serverError}
          </p>
        ) : null}
      </form>
    </div>
  );
}