import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display-md',
        'h1',
        'h2',
        'h3',
        'h3-2',
        'body-lg',
        'body-md',
        'body-md-2',
        'body-md-3',
        'body-sm',
        'body-sm-2',
        'label-lg',
        'label-md',
        'label-md-2',
        'caption',
        'caption-2',
        'micro',
        'micro-2',
        'micro-3',
        'micro-4',
        'micro-5',
        'micro-6',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
