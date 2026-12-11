'use client';

import { useId, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { ButtonLink } from '@/shared/ui/button-link';
import ProTipIcon from '@/shared/assets/icons/pro-tip.svg';
import {
  createProjectSchema,
  type CreateProjectValues,
} from '@/features/projects/validations/create-project.schema';
import { createProject } from '@/features/projects/services/create-project.service';
import { cn } from '@/shared/utils/cn';
import AddProjectIcon from '@/shared/assets/icons/add-project.svg';

export function CreateProjectForm() {
  const descriptionId = useId();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { title: '', description: '' },
  });

  const descriptionValue = useWatch({ control, name: 'description' }) ?? '';
  const descriptionLength = descriptionValue.length;

  async function onSubmit(values: CreateProjectValues) {
    setServerError(null);
    try {
      await createProject(values);
      reset({ title: '', description: '' });
      toast.success('Project created successfully');
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Failed To Add New Project, Try Again Later',
      );
    }
  }

  const descriptionError = errors.description?.message;
  const hasDescriptionError = Boolean(descriptionError);

  return (
    <div className="mt-4 w-full max-w-2xl mx-auto rounded-lg border border-border/20 bg-background-alt shadow-card">
      <div className="flex flex-col gap-8 p-6 sm:px-8 sm:py-9">
        <div className="flex items-center gap-4">
          <AddProjectIcon className="h-11 w-11.5 shrink-0" aria-hidden />
          <div className="flex min-w-0 flex-col">
            <h2 className="text-h2 text-primary-deep">Initialize New Project</h2>
            <p className="text-body-md-2 text-text-slate">
              Define the scope and foundational details of your project.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-8"
        >
          <div className="[&_label]:tracking-[0.55px] [&_label]:uppercase">
            <Input
              label={
                <>
                  Project Title <span className="text-error">*</span>
                </>
              }
              placeholder="Project Title"
              error={errors.title?.message}
              {...register('title')}
            />
          </div>

          <div className="flex w-full flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor={descriptionId}
                className="text-caption text-text-slate"
              >
                Description
              </label>
              <span className="text-caption-2 text-text-slate/60">Optional</span>
            </div>
            <textarea
              id={descriptionId}
              rows={5}
              maxLength={500}
              placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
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
            <div className="flex items-start justify-between gap-4">
              {hasDescriptionError ? (
                <p
                  id={`${descriptionId}-error`}
                  className="text-body-sm text-error"
                  role="alert"
                >
                  {descriptionError}
                </p>
              ) : (
                <span />
              )}
              <p className="shrink-0 text-caption text-text-slate">
                {descriptionLength} / 500 characters
              </p>
            </div>
          </div>

          {serverError ? (
            <p role="alert" className="text-center text-body-sm text-error">
              {serverError}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-4 mt-4 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink
  href="/project"
  variant="text"
  className="px-6 text-label-md text-text-slate sm:justify-start"
>
  Back
</ButtonLink>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="primary"
              className="px-6"
            >
              {isSubmitting ? 'Creating...' : 'Create Project'}
            </Button>
          </div>
        </form>
      </div>

      <div className="flex items-start gap-3 rounded-b-lg bg-highlight-pale px-6 py-4 sm:pl-6 sm:pr-11">
      <ProTipIcon
  className="mt-0.5 h-3.75 w-[11.25px] shrink-0 text-text-slate"
  aria-hidden
/>
        <p className="text-body-sm-2 text-text-slate">
          <span className="font-bold">Pro Tip:</span> You can invite project
          members and assign epics immediately after the initial creation
          process.
        </p>
      </div>
    </div>
  );
}