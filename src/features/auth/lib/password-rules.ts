export type PasswordRule = {
  id: string;
  label: string;
  test: (value: string) => boolean;
};

const hasMinLength = (value: string) => value.length >= 8;
const hasMaxLength = (value: string) => value.length <= 64;
const hasNoSpaces = (value: string) => !/\s/.test(value);
const hasUppercase = (value: string) => /[A-Z]/.test(value);
const hasLowercase = (value: string) => /[a-z]/.test(value);
const hasNumber = (value: string) => /[0-9]/.test(value);
const hasSpecial = (value: string) => /[!@#$%^&*]/.test(value);

/** Live checklist items shown in the UI (Figma grouped rules). */
export const passwordChecklistRules: PasswordRule[] = [
  {
    id: 'min-length',
    label: 'At least 8 characters',
    test: hasMinLength,
  },
  {
    id: 'case-and-digit',
    label: 'One uppercase, lowercase, and digit',
    test: (value) =>
      hasUppercase(value) && hasLowercase(value) && hasNumber(value),
  },
  {
    id: 'special',
    label: 'One special character',
    test: hasSpecial,
  },
];

/** Individual validation rules used for form error messages. */
export const passwordValidationRules: PasswordRule[] = [
  {
    id: 'min-length',
    label: 'At least 8 characters',
    test: hasMinLength,
  },
  {
    id: 'max-length',
    label: 'At most 64 characters',
    test: hasMaxLength,
  },
  {
    id: 'no-spaces',
    label: 'No spaces',
    test: hasNoSpaces,
  },
  {
    id: 'uppercase',
    label: 'One uppercase letter',
    test: hasUppercase,
  },
  {
    id: 'lowercase',
    label: 'One lowercase letter',
    test: hasLowercase,
  },
  {
    id: 'number',
    label: 'One number',
    test: hasNumber,
  },
  {
    id: 'special',
    label: 'One special character (!@#$%^&*)',
    test: hasSpecial,
  },
];

export function getFailedPasswordRules(password: string): PasswordRule[] {
  return passwordValidationRules.filter((rule) => !rule.test(password));
}
