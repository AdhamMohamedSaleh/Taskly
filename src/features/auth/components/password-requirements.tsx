import CheckCircleIcon from '@/shared/assets/icons/check-circle.svg';
import { passwordChecklistRules } from '@/features/auth/lib/password-rules';

type PasswordRequirementsProps = {
  password: string;
};

export function PasswordRequirements({ password }: PasswordRequirementsProps) {
  return (
    <ul className="flex flex-col gap-[7.5px] rounded-lg bg-highlight-pale p-4">
      {passwordChecklistRules.map((rule) => {
        const passed = rule.test(password);

        return (
          <li key={rule.id} className="flex items-center gap-2">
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
