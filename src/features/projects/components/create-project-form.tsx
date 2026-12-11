'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import {
  createProjectSchema,
  type CreateProjectValues,
} from '@/features/projects/validations/create-project.schema';
import { createProject } from '@/features/projects/services/create-project.service';
import { cn } from '@/shared/utils/cn';
import { useId } from 'react';

export function CreateProjectForm() {
  const descriptionId = useId();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { title: '', description: '' },
  });

  async function onSubmit(values: CreateProjectValues) {
    try {
      await createProject(values);
      reset({ title: '', description: '' });
      toast.success('Project created successfully');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Failed To Add New Project, Try Again Later',
      );
    }
  }

  const descriptionError = errors.description?.message;
  const hasDescriptionError = Boolean(descriptionError);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex w-full max-w-xl flex-col gap-6"
    >
      <Input
        label="Project Title"
        placeholder="e.g. Skyline Residence Phase II"
        error={errors.title?.message}
        {...register('title')}
      />

      <div className="flex w-full flex-col gap-1.5">
        <label htmlFor={descriptionId} className="text-caption text-text-slate">
          Description (optional)
        </label>
        <textarea
          id={descriptionId}
          rows={5}
          placeholder="Short summary of the project"
          aria-invalid={hasDescriptionError}
          aria-describedby={
            hasDescriptionError ? `${descriptionId}-error` : undefined
          }
          className={cn(
            'w-full resize-y rounded-lg bg-input p-4 text-body-lg text-text-primary outline-none',
            'placeholder:text-text-muted',
            'focus-visible:ring-2 focus-visible:ring-brand',
            hasDescriptionError && 'ring-2 ring-error',
          )}
          {...register('description')}
        />
        {hasDescriptionError ? (
          <p
            id={`${descriptionId}-error`}
            className="text-body-sm text-error"
            role="alert"
          >
            {descriptionError}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={isSubmitting} fullWidth>
        {isSubmitting ? 'Creating...' : 'Create'}
      </Button>
    </form>
  );
}