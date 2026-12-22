import { Fragment, type ReactNode } from 'react';
import Link from 'next/link';
import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';

type BreadcrumbItem = { label: ReactNode; href?: string };

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="hidden items-center gap-2 text-label-md-2 uppercase sm:flex"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <Fragment key={index}>
            {index > 0 ? (
              <ArrowBreadcrumbIcon
                className="h-1.5 w-1 text-text-secondary"
                aria-hidden
              />
            ) : null}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-text-secondary/60 hover:text-text-secondary"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={
                  isLast
                    ? 'text-primary-deep'
                    : 'max-w-56 truncate text-text-secondary/60'
                }
              >
                {item.label}
              </span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
