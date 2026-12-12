'use client';

import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';

import { cn } from '@/shared/utils/cn';

type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
};

function getPageItems(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const items: Array<number | 'ellipsis'> = [1];

  if (currentPage > 3) {
    items.push('ellipsis');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }

  if (currentPage < totalPages - 2) {
    items.push('ellipsis');
  }

  items.push(totalPages);
  return items;
}

export function Pagination({
  currentPage = 1,
  totalPages = 15,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages < 1) {
    return null;
  }

  const items = getPageItems(currentPage, totalPages);

  const cellClassName =
    'flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border/30 text-body-md';

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-end gap-2', className)}
    >
      <ul className="flex items-center gap-2">
        <li>
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => onPageChange?.(currentPage - 1)}
            className={cn(
              cellClassName,
              'cursor-pointer text-text-secondary disabled:cursor-not-allowed',
            )}
          >
            <ArrowBreadcrumbIcon
              className="h-1.75 w-1 rotate-180 text-text-secondary"
              aria-hidden
            />
          </button>
        </li>

        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <li key={`ellipsis-${index}`}>
              <span
                className={cn(cellClassName, 'text-text-secondary')}
                aria-hidden
              >
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={() => onPageChange?.(item)}
                className={cn(
                  cellClassName,
                  'cursor-pointer',
                  item === currentPage
                    ? 'border-transparent bg-primary-deep text-surface'
                    : 'text-text-secondary',
                )}
              >
                {item}
              </button>
            </li>
          ),
        )}

        <li>
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange?.(currentPage + 1)}
            className={cn(
              cellClassName,
              'cursor-pointer text-text-secondary disabled:cursor-not-allowed disabled:opacity-40',
            )}
          >
            <ArrowBreadcrumbIcon
              className="h-1.75 w-1 text-text-secondary"
              aria-hidden
            />
          </button>
        </li>
      </ul>
    </nav>
  );
}
