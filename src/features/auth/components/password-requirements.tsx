import CheckCircleIcon from '@/shared/assets/icons/check-circle.svg';

type PasswordRequirementsProps = {
  password: string;
};

const rules = [
  {
    label: 'At least 8 characters',
    test: (value: string) => value.length >= 8,
  },
  {
    label: 'One uppercase, lowercase, and digit',
    test: (value: string) =>
      /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value),
  },
  {
    label: 'One special character',
    test: (value: string) => /[!@#$%^&*]/.test(value),
  },
] as const;

export function PasswordRequirements({ password }: PasswordRequirementsProps) {
  return (
    <ul className="flex flex-col gap-[7.5px] rounded-lg bg-highlight-pale p-4">
      {rules.map((rule) => {
        const passed = rule.test(password);

        return (
          <li key={rule.label} className="flex items-center gap-2">
            {passed ? (
              <CheckCircleIcon
                className="h-3 w-3 shrink-0 text-success-dark"
                aria-hidden
              />
            ) : (
              <span
                className="h-3 w-3 shrink-0 rounded-full border border-text-muted"
                aria-hidden
              />
            )}
            <span className="text-caption-2 text-text-secondary">
              {rule.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
