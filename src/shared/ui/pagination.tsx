import Link from 'next/link';
import type { ReactNode } from 'react';
import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';
import { cn } from '@/shared/utils/cn';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  getPageHref: (page: number) => string;
  className?: string;
};

type PageItem = number | 'ellipsis';

const cellClassName =
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border/30 text-body-md';

function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  let start =
    currentPage === totalPages ? totalPages - 2 : Math.max(2, currentPage - 1);
  let end = currentPage === 1 ? 3 : Math.min(totalPages - 1, currentPage + 1);

  if (start === 3) {
    start = 2;
  }
  if (end === totalPages - 2) {
    end = totalPages - 1;
  }

  const items: PageItem[] = [1];
  if (start > 2) {
    items.push('ellipsis');
  }
  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }
  if (end < totalPages - 1) {
    items.push('ellipsis');
  }
  items.push(totalPages);

  return items;
}

type PageControlProps = {
  href: string | null;
  label: string;
  children: ReactNode;
};

function PageControl({ href, label, children }: PageControlProps) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={cn(
          cellClassName,
          'cursor-not-allowed text-text-secondary opacity-40',
        )}
      >
        {children}
        <span className="sr-only">{label}</span>
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(cellClassName, 'text-text-secondary')}
    >
      {children}
    </Link>
  );
}

export function Pagination({
  currentPage,
  totalPages,
  getPageHref,
  className,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const items = getPageItems(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-end gap-2', className)}
    >
      <ul className="flex items-center gap-2">
        <li>
          <PageControl
            href={currentPage > 1 ? getPageHref(currentPage - 1) : null}
            label="Previous page"
          >
            <ArrowBreadcrumbIcon
              className="h-1.75 w-1 rotate-180 text-text-secondary"
              aria-hidden
            />
          </PageControl>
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
              <Link
                href={getPageHref(item)}
                aria-label={`Page ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
                className={cn(
                  cellClassName,
                  item === currentPage
                    ? 'border-transparent bg-primary-deep text-surface'
                    : 'text-text-secondary',
                )}
              >
                {item}
              </Link>
            </li>
          ),
        )}

        <li>
          <PageControl
            href={
              currentPage < totalPages ? getPageHref(currentPage + 1) : null
            }
            label="Next page"
          >
            <ArrowBreadcrumbIcon
              className="h-1.75 w-1 text-text-secondary"
              aria-hidden
            />
          </PageControl>
        </li>
      </ul>
    </nav>
  );
}
