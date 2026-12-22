'use client';

import { useId, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { ButtonLink } from '@/shared/ui/button-link';
import ProTipIcon from '@/shared/assets/icons/pro-tip.svg';
import AddProjectIcon from '@/shared/assets/icons/add-project.svg';
import {
  createProjectSchema,
  type CreateProjectValues,
} from '@/features/projects/validations/create-project.schema';
import { updateProject } from '@/features/projects/services/update-project.service';
import type { ProjectSummary } from '@/features/projects/services/get-project-by-id.service';
import { cn } from '@/shared/utils/cn';
import { useAppDispatch } from '@/shared/store/hooks';
import { setActiveProjectName } from '@/features/projects/store/active-project.slice';

type EditProjectFormProps = {
  project: ProjectSummary;
};

export function EditProjectForm({ project }: EditProjectFormProps) {
  const descriptionId = useId();
  const [serverError, setServerError] = useState<string | null>(null);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateProjectValues>({
    resolver: zodResolver(createProjectSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      title: project.name,
      description: project.description ?? '',
    },
  });

  const descriptionValue = useWatch({ control, name: 'description' }) ?? '';
  const descriptionLength = descriptionValue.length;

  async function onSubmit(values: CreateProjectValues) {
    setServerError(null);
    try {
      await updateProject(project.id, values);
      dispatch(setActiveProjectName(values.title));
      toast.success('Project updated successfully');
      router.push('/project');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Please try again later.';
      setServerError(`Failed to update project: ${message}`);
    }
  }

  const descriptionError = errors.description?.message;
  const hasDescriptionError = Boolean(descriptionError);

  return (
    <div className="mx-auto w-full rounded-lg border-border/20 bg-background-alt sm:mt-6 sm:max-w-[69.7%] sm:border sm:shadow-xs 2xl:max-w-[42.15%]">
      <div
        className={cn(
          'flex flex-col px-6 pt-8 sm:px-8 sm:pt-8',
          serverError ? 'pb-0' : 'pb-12',
        )}
      >
        <div className="flex items-center gap-4 max-sm:mb-8">
          <AddProjectIcon
            className="hidden h-11 w-11.5 shrink-0 sm:block"
            aria-hidden
          />
          <div className="flex min-w-0 flex-col">
            <h2 className="text-h2 text-primary-deep">Edit Project</h2>
            <p className="text-body-md-2 text-text-slate">
              Define the scope and foundational details of your project.
            </p>
          </div>
        </div>
        <div
          role="separator"
          className="-mx-6 mt-10 mb-8 hidden border-t border-border/20 sm:-mx-8 sm:block"
        />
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
              <span className="text-caption-2 text-text-slate/60">
                Optional
              </span>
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

          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <ButtonLink
              href="/project"
              variant="text"
              className="px-6 text-label-lg text-primary-deep sm:justify-start sm:text-label-md sm:text-text-slate"
            >
              Cancel
            </ButtonLink>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="primary"
              className="px-6"
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>

          {serverError ? (
            <p
              role="alert"
              className="mb-8 text-center text-body-sm text-error sm:mt-8 sm:mb-12"
            >
              {serverError}
            </p>
          ) : null}
        </form>
      </div>

      <div className="flex items-start gap-3 rounded-lg bg-sidebar px-6 py-4 max-sm:mx-6 sm:rounded-t-none sm:border-t-0 sm:border-border/20 sm:py-6 sm:pr-8 sm:pl-6">
        <ProTipIcon
          className="mt-0.5 hidden h-3.75 w-[11.25px] shrink-0 text-text-slate sm:block"
          aria-hidden
        />
        <p className="flex flex-col gap-2 text-body-sm-2 text-text-slate sm:flex-row sm:gap-0.5">
          <span className="leading-[19.5px] font-bold">Pro Tip:</span>
          <span>
            You can invite project members and assign epics immediately after
            the initial creation process.
          </span>
        </p>
      </div>
    </div>
  );
}
