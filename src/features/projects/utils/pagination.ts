export const PROJECTS_PAGE_SIZE = 5;

export function parseContentRangeTotal(header: string | null) {
  if (!header) {
    return null;
  }

  const total = Number(header.split('/')[1]);
  return Number.isInteger(total) && total >= 0 ? total : null;
}

export function getTotalPages(totalCount: number, limit: number) {
  return limit > 0 ? Math.ceil(totalCount / limit) : 0;
}
