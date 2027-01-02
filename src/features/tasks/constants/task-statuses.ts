export const TASK_STATUSES = [
    {
      id: 'todo',
      label: 'TO DO',
      dotClassName: 'bg-text-subtle',
      countClassName: 'bg-highlight-soft text-primary-deep',
    },
    {
      id: 'in-progress',
      label: 'IN PROGRESS',
      dotClassName: 'bg-primary-deep',
      countClassName: 'bg-highlight-pale text-primary-deep',
    },
    {
      id: 'blocked',
      label: 'BLOCKED',
      dotClassName: 'bg-error',
      countClassName: 'bg-error-light text-error-dark',
    },
    {
      id: 'in-review',
      label: 'IN REVIEW',
      dotClassName: 'bg-text-slate',
      countClassName: 'bg-highlight-soft text-primary-deep',
    },
    {
      id: 'ready-for-qa',
      label: 'READY FOR QA',
      dotClassName: 'bg-primary-deep',
      countClassName: 'bg-highlight-pale text-primary-deep',
    },
    {
      id: 'reopened',
      label: 'REOPENED',
      dotClassName: 'bg-error',
      countClassName: 'bg-error-light text-error-dark',
    },
    {
      id: 'ready-for-prod',
      label: 'READY FOR PROD',
      dotClassName: 'bg-success-dark',
      countClassName: 'bg-success-light text-success-dark',
    },
    {
      id: 'done',
      label: 'DONE',
      dotClassName: 'bg-success',
      countClassName: 'bg-success text-surface',
    },
  ] as const;